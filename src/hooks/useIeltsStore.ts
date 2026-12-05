import { useCallback, useEffect, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import { shiftDaysISO, todayISO } from '../lib/analytics';
import {
  DEFAULT_WIDGET_ORDER,
  clampBand,
  clampInt,
  clampString,
  dedupeDisplayName,
  isValidDateStr,
  makeSafeId,
  roundIeltsOverall,
  validateBackupJson,
} from '../lib/validation';
import {
  CURATED_ARTICLES,
  CURATED_VOCAB_CARDS,
  buildSeededArticleDoc,
  buildSeededVocabDoc,
} from '../data/articles';
import { countWords, estimateReadingMinutes } from '../lib/documentParser';
import {
  ArticleBookmark,
  ArticleComprehension,
  ArticleHighlight,
  ArticleItem,
  ArticleLevel,
  ArticleReadingLog,
  ArticleSourceType,
  BackupPayload,
  DashboardWidgetId,
  DistractionLog,
  FocusSession,
  GoalItem,
  Habit,
  ListeningMockAttempt,
  MockTest,
  ReadingAttempt,
  ReadingMockAttempt,
  ReadingMode,
  StudySession,
  TaskItem,
  ToastItem,
  UserProfile,
  VocabCardItem,
  VocabMastery,
  WeeklyReview,
} from '../types/ielts';

function isPermissionError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return msg.includes('missing or insufficient permissions') || msg.includes('permission-denied');
}

export function useIeltsStore() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [mockTests, setMockTests] = useState<MockTest[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [focusSessions, setFocusSessions] = useState<FocusSession[]>([]);
  const [distractions, setDistractions] = useState<DistractionLog[]>([]);
  const [goals, setGoals] = useState<GoalItem[]>([]);
  const [weeklyReviews, setWeeklyReviews] = useState<WeeklyReview[]>([]);
  const [readingAttempts, setReadingAttempts] = useState<ReadingAttempt[]>([]);
  const [readingMockAttempts, setReadingMockAttempts] = useState<ReadingMockAttempt[]>([]);
  const [listeningMockAttempts, setListeningMockAttempts] = useState<ListeningMockAttempt[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [vocabCards, setVocabCards] = useState<VocabCardItem[]>([]);
  const [articleLogs, setArticleLogs] = useState<ArticleReadingLog[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const profileBootstrappedRef = useRef<string | null>(null);
  const articleSeedRunningRef = useRef<string | null>(null);

  const pushToast = useCallback(
    (type: ToastItem['type'], title: string, description?: string) => {
      const id = makeSafeId('toast');
      setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Theme sync on documentElement
  const theme: 'dark' | 'light' = profile?.theme ?? 'dark';
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setProfile(null);
        setStudySessions([]);
        setMockTests([]);
        setHabits([]);
        setTasks([]);
        setFocusSessions([]);
        setDistractions([]);
        setGoals([]);
        setWeeklyReviews([]);
        setReadingAttempts([]);
        setReadingMockAttempts([]);
        setListeningMockAttempts([]);
        setArticles([]);
        setVocabCards([]);
        setArticleLogs([]);
        setLoadingData(false);
        profileBootstrappedRef.current = null;
        articleSeedRunningRef.current = null;
      }
    });
    return () => unsub();
  }, []);

  // Bootstrap UserProfile if missing
  useEffect(() => {
    if (!authReady || !user) return;
    if (profileBootstrappedRef.current === user.uid) return;
    profileBootstrappedRef.current = user.uid;

    const ensureProfile = async () => {
      const userPath = `users/${user.uid}`;
      try {
        const ref = doc(db, 'users', user.uid);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          const defaultExamDate = shiftDaysISO(todayISO(), 90);
          const initialProfile: UserProfile = {
            uid: user.uid,
            displayName: dedupeDisplayName(user.displayName || 'Nodirbek', 'Nodirbek'),
            email: clampString(user.email || 'user@example.com', 120, 'user@example.com'),
            targetBand: 8.0,
            examDate: defaultExamDate,
            dailyStudyGoalMins: 180,
            dailyFocusGoalMins: 120,
            theme: 'dark',
            widgetOrder: DEFAULT_WIDGET_ORDER,
            hiddenWidgets: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(ref, initialProfile);
        } else {
          const existingData = snap.data() as Partial<UserProfile>;
          const cleaned = dedupeDisplayName(existingData.displayName, 'Nodirbek');
          if (existingData.displayName && existingData.displayName !== cleaned) {
            await updateDoc(ref, {
              displayName: cleaned,
              updatedAt: serverTimestamp(),
            });
          }
        }
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.WRITE, userPath);
        }
        pushToast('error', 'Failed to initialize profile', 'Please check your connection and try again.');
      }
    };

    void ensureProfile();
  }, [authReady, user, pushToast]);

  // Real-time Firestore listeners (strictly gated on authReady && user)
  useEffect(() => {
    if (!authReady || !user) return;
    setLoadingData(true);
    const uid = user.uid;

    const unsubs: Array<() => void> = [];
    let settledCount = 0;
    const markSettled = () => {
      settledCount++;
      if (settledCount >= 15) setLoadingData(false);
    };

    unsubs.push(
      onSnapshot(
        doc(db, 'users', uid),
        (snap) => {
          if (snap.exists()) {
            const data = snap.data() as UserProfile;
            setProfile({
              ...data,
              displayName: dedupeDisplayName(data.displayName, 'Nodirbek'),
              widgetOrder:
                Array.isArray(data.widgetOrder) && data.widgetOrder.length > 0
                  ? (data.widgetOrder as DashboardWidgetId[])
                  : DEFAULT_WIDGET_ORDER,
              hiddenWidgets: Array.isArray(data.hiddenWidgets)
                ? (data.hiddenWidgets as DashboardWidgetId[])
                : [],
            });
          }
          markSettled();
        },
        (err) => {
          markSettled();
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        }
      )
    );

    const subscribeCol = <T,>(
      subName: string,
      orderField: string,
      setter: (items: T[]) => void
    ) => {
      const path = `users/${uid}/${subName}`;
      const q = query(collection(db, 'users', uid, subName), orderBy(orderField, 'desc'));
      unsubs.push(
        onSnapshot(
          q,
          (snap) => {
            setter(snap.docs.map((d) => d.data() as T));
            markSettled();
          },
          (err) => {
            markSettled();
            handleFirestoreError(err, OperationType.LIST, path);
          }
        )
      );
    };

    subscribeCol<StudySession>('studySessions', 'date', setStudySessions);
    subscribeCol<MockTest>('mockTests', 'date', setMockTests);
    subscribeCol<Habit>('habits', 'createdAt', setHabits);
    subscribeCol<TaskItem>('tasks', 'dueDate', setTasks);
    subscribeCol<FocusSession>('focusSessions', 'date', setFocusSessions);
    subscribeCol<DistractionLog>('distractions', 'date', setDistractions);
    subscribeCol<GoalItem>('goals', 'deadline', setGoals);
    subscribeCol<WeeklyReview>('weeklyReviews', 'weekStart', setWeeklyReviews);
    subscribeCol<ReadingAttempt>('readingAttempts', 'createdAt', setReadingAttempts);
    subscribeCol<ReadingMockAttempt>('readingMockAttempts', 'createdAt', setReadingMockAttempts);
    subscribeCol<ListeningMockAttempt>('listeningMockAttempts', 'createdAt', setListeningMockAttempts);
    subscribeCol<ArticleItem>('articles', 'addedDate', setArticles);
    subscribeCol<VocabCardItem>('vocabCards', 'dateAdded', setVocabCards);
    subscribeCol<ArticleReadingLog>('articleLogs', 'date', setArticleLogs);

    return () => {
      for (const u of unsubs) u();
    };
  }, [authReady, user]);

  // One-time auto-seed for the 10 curated IELTS/Psychology articles & 60 Uzbek vocabulary cards
  useEffect(() => {
    if (!authReady || !user || loadingData) return;
    const uid = user.uid;
    const seedKey = `nodirbek_articles_seeded_${uid}`;
    if (articleSeedRunningRef.current === uid) return;
    if (localStorage.getItem(seedKey) === '1') return;
    if (articles.length > 0 || vocabCards.length > 0) {
      localStorage.setItem(seedKey, '1');
      return;
    }

    articleSeedRunningRef.current = uid;
    const seedCuratedLibrary = async () => {
      try {
        const today = todayISO();
        const ops: Array<{ col: string; id: string; data: Record<string, unknown> }> = [];

        for (const seed of CURATED_ARTICLES) {
          ops.push({
            col: 'articles',
            id: seed.id,
            data: {
              ...buildSeededArticleDoc(seed, uid, today),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
          });
        }

        for (const vSeed of CURATED_VOCAB_CARDS) {
          ops.push({
            col: 'vocabCards',
            id: vSeed.id,
            data: {
              ...buildSeededVocabDoc(vSeed, uid, today),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
          });
        }

        for (let i = 0; i < ops.length; i += 400) {
          const batch = writeBatch(db);
          for (const op of ops.slice(i, i + 400)) {
            batch.set(doc(db, 'users', uid, op.col, op.id), op.data);
          }
          await batch.commit();
        }
        localStorage.setItem(seedKey, '1');
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.WRITE, `users/${uid}/articles`);
        }
      }
    };

    void seedCuratedLibrary();
  }, [authReady, user, loadingData, articles.length, vocabCards.length]);

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      pushToast('success', 'Signed in', 'Workspace synced with your cloud database.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign-in cancelled.';
      pushToast('error', 'Authentication failed', message);
    }
  }, [pushToast]);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      pushToast('info', 'Signed out');
    } catch {
      pushToast('error', 'Failed to sign out');
    }
  }, [pushToast]);

  // Profile Preferences Update
  const updateProfile = useCallback(
    async (
      patch: Partial<
        Pick<
          UserProfile,
          | 'displayName'
          | 'targetBand'
          | 'examDate'
          | 'dailyStudyGoalMins'
          | 'dailyFocusGoalMins'
          | 'theme'
          | 'widgetOrder'
          | 'hiddenWidgets'
        >
      >
    ) => {
      if (!user || !profile) return;
      const path = `users/${user.uid}`;
      const payload: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (patch.displayName !== undefined) {
        payload.displayName = dedupeDisplayName(patch.displayName, profile.displayName);
      }
      if (patch.targetBand !== undefined) {
        payload.targetBand = Math.max(4.0, Math.min(9.0, clampBand(patch.targetBand, 8.0)));
      }
      if (patch.examDate !== undefined && isValidDateStr(patch.examDate)) {
        payload.examDate = patch.examDate;
      }
      if (patch.dailyStudyGoalMins !== undefined) {
        payload.dailyStudyGoalMins = clampInt(patch.dailyStudyGoalMins, 15, 720, 180);
      }
      if (patch.dailyFocusGoalMins !== undefined) {
        payload.dailyFocusGoalMins = clampInt(patch.dailyFocusGoalMins, 15, 720, 120);
      }
      if (patch.theme !== undefined) {
        payload.theme = patch.theme;
      }
      if (patch.widgetOrder !== undefined) {
        payload.widgetOrder = patch.widgetOrder.slice(0, 12);
      }
      if (patch.hiddenWidgets !== undefined) {
        payload.hiddenWidgets = patch.hiddenWidgets.slice(0, 12);
      }

      try {
        await updateDoc(doc(db, 'users', user.uid), payload);
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Failed to update preferences');
      }
    },
    [user, profile, pushToast]
  );

  const toggleTheme = useCallback(async () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    await updateProfile({ theme: next });
  }, [theme, updateProfile]);

  // Study Sessions CRUD
  const addStudySession = useCallback(
    async (input: {
      skill: StudySession['skill'];
      topic: string;
      durationMins: number;
      date: string;
      quality: number;
      notes: string;
      sourceFocusId?: string;
    }) => {
      if (!user) return false;
      const topic = clampString(input.topic, 140);
      if (!topic) {
        pushToast('error', 'Topic required', 'Please enter a study topic.');
        return false;
      }
      // Duplicate prevention when linked to a focus session
      if (input.sourceFocusId) {
        const dup = studySessions.some((s) => s.sourceFocusId === input.sourceFocusId);
        if (dup) return true;
      }

      const id = makeSafeId('study');
      const path = `users/${user.uid}/studySessions/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'studySessions', id), {
          id,
          userId: user.uid,
          skill: input.skill,
          topic,
          durationMins: clampInt(input.durationMins, 1, 600, 30),
          date: isValidDateStr(input.date) ? input.date : todayISO(),
          quality: clampInt(input.quality, 1, 5, 4),
          notes: clampString(input.notes, 1000),
          sourceFocusId: clampString(input.sourceFocusId ?? '', 128),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Study session logged', `${input.skill} · ${input.durationMins}m`);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save study session');
        return false;
      }
    },
    [user, studySessions, pushToast]
  );

  const updateStudySession = useCallback(
    async (
      id: string,
      patch: Partial<Pick<StudySession, 'skill' | 'topic' | 'durationMins' | 'date' | 'quality' | 'notes'>>
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/studySessions/${id}`;
      const safePatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.skill !== undefined) safePatch.skill = patch.skill;
      if (patch.topic !== undefined) {
        const cleanTopic = clampString(patch.topic, 140);
        if (!cleanTopic) {
          pushToast('error', 'Topic required');
          return;
        }
        safePatch.topic = cleanTopic;
      }
      if (patch.durationMins !== undefined) {
        safePatch.durationMins = clampInt(patch.durationMins, 1, 600, 30);
      }
      if (patch.date !== undefined && isValidDateStr(patch.date)) {
        safePatch.date = patch.date;
      }
      if (patch.quality !== undefined) {
        safePatch.quality = clampInt(patch.quality, 1, 5, 4);
      }
      if (patch.notes !== undefined) {
        safePatch.notes = clampString(patch.notes, 1000);
      }
      try {
        await updateDoc(doc(db, 'users', user.uid, 'studySessions', id), safePatch);
        pushToast('success', 'Study session updated');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update study session');
      }
    },
    [user, pushToast]
  );

  const deleteStudySession = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/studySessions/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'studySessions', id));
        pushToast('info', 'Study session removed');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete study session');
      }
    },
    [user, pushToast]
  );

  // Mock Tests CRUD
  const addMockTest = useCallback(
    async (input: {
      title: string;
      date: string;
      listening: number;
      reading: number;
      writing: number;
      speaking: number;
      notes: string;
    }) => {
      if (!user) return false;
      const title = clampString(input.title, 120);
      if (!title) {
        pushToast('error', 'Test title required');
        return false;
      }
      const date = isValidDateStr(input.date) ? input.date : todayISO();
      const duplicate = mockTests.some(
        (m) => m.title.toLowerCase() === title.toLowerCase() && m.date === date
      );
      if (duplicate) {
        pushToast('error', 'Duplicate mock test', `"${title}" on ${date} already exists.`);
        return false;
      }
      const listening = clampBand(input.listening, 6.0);
      const reading = clampBand(input.reading, 6.0);
      const writing = clampBand(input.writing, 6.0);
      const speaking = clampBand(input.speaking, 6.0);
      const overall = roundIeltsOverall(listening, reading, writing, speaking);
      const id = makeSafeId('mock');
      const path = `users/${user.uid}/mockTests/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'mockTests', id), {
          id,
          userId: user.uid,
          title,
          date,
          listening,
          reading,
          writing,
          speaking,
          overall,
          notes: clampString(input.notes, 1000),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Mock test recorded', `Overall Band ${overall.toFixed(1)}`);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save mock test');
        return false;
      }
    },
    [user, mockTests, pushToast]
  );

  const updateMockTest = useCallback(
    async (
      id: string,
      input: {
        title: string;
        date: string;
        listening: number;
        reading: number;
        writing: number;
        speaking: number;
        notes: string;
      }
    ) => {
      if (!user) return;
      const listening = clampBand(input.listening, 6.0);
      const reading = clampBand(input.reading, 6.0);
      const writing = clampBand(input.writing, 6.0);
      const speaking = clampBand(input.speaking, 6.0);
      const overall = roundIeltsOverall(listening, reading, writing, speaking);
      const path = `users/${user.uid}/mockTests/${id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'mockTests', id), {
          title: clampString(input.title, 120, 'Mock Test'),
          date: isValidDateStr(input.date) ? input.date : todayISO(),
          listening,
          reading,
          writing,
          speaking,
          overall,
          notes: clampString(input.notes, 1000),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Mock test updated', `Overall Band ${overall.toFixed(1)}`);
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update mock test');
      }
    },
    [user, pushToast]
  );

  const deleteMockTest = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/mockTests/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'mockTests', id));
        pushToast('info', 'Mock test deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete mock test');
      }
    },
    [user, pushToast]
  );

  // Habits CRUD
  const addHabit = useCallback(
    async (input: { title: string; category: Habit['category']; targetPerWeek: number }) => {
      if (!user) return false;
      const title = clampString(input.title, 100);
      if (!title) {
        pushToast('error', 'Habit title required');
        return false;
      }
      if (habits.some((h) => !h.archived && h.title.toLowerCase() === title.toLowerCase())) {
        pushToast('error', 'Duplicate habit', `"${title}" is already tracked.`);
        return false;
      }
      const id = makeSafeId('habit');
      const path = `users/${user.uid}/habits/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'habits', id), {
          id,
          userId: user.uid,
          title,
          category: input.category,
          targetPerWeek: clampInt(input.targetPerWeek, 1, 7, 5),
          completedDates: [],
          archived: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Habit created', title);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save habit');
        return false;
      }
    },
    [user, habits, pushToast]
  );

  const toggleHabitDate = useCallback(
    async (habit: Habit, dateIso: string) => {
      if (!user || !isValidDateStr(dateIso)) return;
      const exists = habit.completedDates.includes(dateIso);
      const next = exists
        ? habit.completedDates.filter((d) => d !== dateIso)
        : [...habit.completedDates, dateIso].sort().slice(-400);
      const path = `users/${user.uid}/habits/${habit.id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'habits', habit.id), {
          completedDates: next,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update habit');
      }
    },
    [user, pushToast]
  );

  const updateHabit = useCallback(
    async (
      id: string,
      patch: Partial<Pick<Habit, 'title' | 'category' | 'targetPerWeek' | 'archived'>>
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/habits/${id}`;
      const safePatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.title !== undefined) safePatch.title = clampString(patch.title, 100, 'Habit');
      if (patch.category !== undefined) safePatch.category = patch.category;
      if (patch.targetPerWeek !== undefined) safePatch.targetPerWeek = clampInt(patch.targetPerWeek, 1, 7, 5);
      if (patch.archived !== undefined) safePatch.archived = Boolean(patch.archived);
      try {
        await updateDoc(doc(db, 'users', user.uid, 'habits', id), safePatch);
        pushToast('success', 'Habit updated');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update habit');
      }
    },
    [user, pushToast]
  );

  const deleteHabit = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/habits/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'habits', id));
        pushToast('info', 'Habit deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete habit');
      }
    },
    [user, pushToast]
  );

  // Tasks CRUD
  const addTask = useCallback(
    async (input: {
      title: string;
      skill: TaskItem['skill'];
      priority: TaskItem['priority'];
      dueDate: string;
      estimatedMins: number;
    }) => {
      if (!user) return false;
      const title = clampString(input.title, 140);
      if (!title) {
        pushToast('error', 'Task title required');
        return false;
      }
      const dueDate = isValidDateStr(input.dueDate) ? input.dueDate : todayISO();
      if (
        tasks.some(
          (t) =>
            t.status !== 'completed' &&
            t.title.toLowerCase() === title.toLowerCase() &&
            t.dueDate === dueDate
        )
      ) {
        pushToast('error', 'Duplicate task', 'An active task with this title and due date exists.');
        return false;
      }
      const id = makeSafeId('task');
      const path = `users/${user.uid}/tasks/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'tasks', id), {
          id,
          userId: user.uid,
          title,
          skill: input.skill,
          priority: input.priority,
          dueDate,
          status: 'todo',
          estimatedMins: clampInt(input.estimatedMins, 5, 480, 30),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Task added', title);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not create task');
        return false;
      }
    },
    [user, tasks, pushToast]
  );

  const setTaskStatus = useCallback(
    async (id: string, status: TaskItem['status']) => {
      if (!user) return;
      const path = `users/${user.uid}/tasks/${id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'tasks', id), {
          status,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update task status');
      }
    },
    [user, pushToast]
  );

  const updateTask = useCallback(
    async (
      id: string,
      patch: Partial<Pick<TaskItem, 'title' | 'skill' | 'priority' | 'dueDate' | 'estimatedMins' | 'status'>>
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/tasks/${id}`;
      const safePatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.title !== undefined) safePatch.title = clampString(patch.title, 140, 'Task');
      if (patch.skill !== undefined) safePatch.skill = patch.skill;
      if (patch.priority !== undefined) safePatch.priority = patch.priority;
      if (patch.dueDate !== undefined && isValidDateStr(patch.dueDate)) safePatch.dueDate = patch.dueDate;
      if (patch.estimatedMins !== undefined) safePatch.estimatedMins = clampInt(patch.estimatedMins, 5, 480, 30);
      if (patch.status !== undefined) safePatch.status = patch.status;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'tasks', id), safePatch);
        pushToast('success', 'Task updated');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update task');
      }
    },
    [user, pushToast]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/tasks/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'tasks', id));
        pushToast('info', 'Task deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete task');
      }
    },
    [user, pushToast]
  );

  // Interconnected Focus Session completion (saves FocusSession + optional StudySession)
  const completeFocusSession = useCallback(
    async (input: {
      label: string;
      skill: FocusSession['skill'];
      durationMins: number;
      distractionCount: number;
      alsoLogStudy: boolean;
    }) => {
      if (!user) return false;
      const id = makeSafeId('focus');
      const date = todayISO();
      const label = clampString(input.label, 120, 'Deep Focus Block');
      const durationMins = clampInt(input.durationMins, 1, 240, 25);
      const path = `users/${user.uid}/focusSessions/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'focusSessions', id), {
          id,
          userId: user.uid,
          label,
          skill: input.skill,
          durationMins,
          date,
          completed: true,
          distractionCount: clampInt(input.distractionCount, 0, 100, 0),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        if (input.alsoLogStudy) {
          const studySkill: StudySession['skill'] =
            input.skill === 'General' ? 'Vocabulary' : input.skill;
          await addStudySession({
            skill: studySkill,
            topic: label,
            durationMins,
            date,
            quality: input.distractionCount === 0 ? 5 : input.distractionCount <= 2 ? 4 : 3,
            notes: `Auto-logged from Focus Timer (${input.distractionCount} interruptions).`,
            sourceFocusId: id,
          });
        } else {
          pushToast('success', 'Focus session recorded', `${durationMins}m deep work completed`);
        }
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save focus session');
        return false;
      }
    },
    [user, addStudySession, pushToast]
  );

  const deleteFocusSession = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/focusSessions/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'focusSessions', id));
        pushToast('info', 'Focus record deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete focus record');
      }
    },
    [user, pushToast]
  );

  // Distractions CRUD
  const addDistraction = useCallback(
    async (input: {
      trigger: string;
      category: DistractionLog['category'];
      severity: DistractionLog['severity'];
      minutesLost: number;
      resisted: boolean;
      date: string;
      actionTaken: string;
    }) => {
      if (!user) return false;
      const trigger = clampString(input.trigger, 120);
      if (!trigger) {
        pushToast('error', 'Trigger description required');
        return false;
      }
      const id = makeSafeId('dist');
      const path = `users/${user.uid}/distractions/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'distractions', id), {
          id,
          userId: user.uid,
          trigger,
          category: input.category,
          severity: input.severity,
          minutesLost: input.resisted ? 0 : clampInt(input.minutesLost, 1, 300, 10),
          resisted: input.resisted,
          date: isValidDateStr(input.date) ? input.date : todayISO(),
          actionTaken: clampString(input.actionTaken, 300),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast(
          'success',
          input.resisted ? 'Self-control win logged' : 'Distraction logged',
          trigger
        );
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save distraction log');
        return false;
      }
    },
    [user, pushToast]
  );

  const updateDistraction = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<
          DistractionLog,
          'trigger' | 'category' | 'severity' | 'minutesLost' | 'resisted' | 'date' | 'actionTaken'
        >
      >
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/distractions/${id}`;
      const safePatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
      if (patch.trigger !== undefined) {
        safePatch.trigger = clampString(patch.trigger, 120, 'Distraction');
      }
      if (patch.category !== undefined) safePatch.category = patch.category;
      if (patch.severity !== undefined) safePatch.severity = patch.severity;
      if (patch.resisted !== undefined) safePatch.resisted = Boolean(patch.resisted);
      if (patch.minutesLost !== undefined || patch.resisted !== undefined) {
        const isResisted = patch.resisted ?? false;
        safePatch.minutesLost = isResisted ? 0 : clampInt(patch.minutesLost ?? 10, 0, 300, 10);
      }
      if (patch.date !== undefined && isValidDateStr(patch.date)) safePatch.date = patch.date;
      if (patch.actionTaken !== undefined) safePatch.actionTaken = clampString(patch.actionTaken, 300);
      try {
        await updateDoc(doc(db, 'users', user.uid, 'distractions', id), safePatch);
        pushToast('success', 'Self-control record updated');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update distraction log');
      }
    },
    [user, pushToast]
  );

  const deleteDistraction = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/distractions/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'distractions', id));
        pushToast('info', 'Distraction log deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete distraction log');
      }
    },
    [user, pushToast]
  );

  // Goals CRUD
  const addGoal = useCallback(
    async (input: {
      title: string;
      category: GoalItem['category'];
      currentValue: number;
      targetValue: number;
      unit: string;
      deadline: string;
    }) => {
      if (!user) return false;
      const title = clampString(input.title, 120);
      const unit = clampString(input.unit, 30);
      if (!title || !unit) {
        pushToast('error', 'Goal title and unit are required');
        return false;
      }
      const targetValue = Math.max(1, Math.min(100000, Number(input.targetValue) || 1));
      const currentValue = Math.max(0, Math.min(100000, Number(input.currentValue) || 0));
      const id = makeSafeId('goal');
      const path = `users/${user.uid}/goals/${id}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'goals', id), {
          id,
          userId: user.uid,
          title,
          category: input.category,
          currentValue,
          targetValue,
          unit,
          deadline: isValidDateStr(input.deadline) ? input.deadline : shiftDaysISO(todayISO(), 30),
          status: currentValue >= targetValue ? 'completed' : 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Goal added', title);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save goal');
        return false;
      }
    },
    [user, pushToast]
  );

  const updateGoalProgress = useCallback(
    async (goal: GoalItem, nextValue: number) => {
      if (!user) return;
      const clamped = Math.max(0, Math.min(100000, nextValue));
      const status: GoalItem['status'] = clamped >= goal.targetValue ? 'completed' : 'active';
      const path = `users/${user.uid}/goals/${goal.id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'goals', goal.id), {
          currentValue: clamped,
          status,
          updatedAt: serverTimestamp(),
        });
        if (status === 'completed' && goal.status !== 'completed') {
          pushToast('success', 'Goal completed', goal.title);
        }
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update goal');
      }
    },
    [user, pushToast]
  );

  const updateGoal = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<GoalItem, 'title' | 'category' | 'currentValue' | 'targetValue' | 'unit' | 'deadline'>
      >
    ) => {
      if (!user) return;
      const existing = goals.find((g) => g.id === id);
      if (!existing) return;
      const nextCurr =
        patch.currentValue !== undefined
          ? Math.max(0, Math.min(100000, Number(patch.currentValue) || 0))
          : existing.currentValue;
      const nextTarget =
        patch.targetValue !== undefined
          ? Math.max(1, Math.min(100000, Number(patch.targetValue) || 1))
          : existing.targetValue;
      const nextStatus: GoalItem['status'] = nextCurr >= nextTarget ? 'completed' : 'active';
      const path = `users/${user.uid}/goals/${id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'goals', id), {
          title: clampString(patch.title ?? existing.title, 120, existing.title),
          category: patch.category ?? existing.category,
          currentValue: nextCurr,
          targetValue: nextTarget,
          unit: clampString(patch.unit ?? existing.unit, 30, existing.unit),
          deadline:
            patch.deadline && isValidDateStr(patch.deadline) ? patch.deadline : existing.deadline,
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Goal updated');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update goal');
      }
    },
    [user, goals, pushToast]
  );

  const deleteGoal = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/goals/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'goals', id));
        pushToast('info', 'Goal deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete goal');
      }
    },
    [user, pushToast]
  );

  // Weekly Review Upsert (Create or Update cleanly)
  const saveWeeklyReview = useCallback(
    async (input: {
      id: string;
      weekStart: string;
      weekEnd: string;
      totalStudyMins: number;
      totalFocusMins: number;
      tasksCompleted: number;
      habitRate: number;
      distractionsCount: number;
      wins: string;
      bottlenecks: string;
      nextWeekFocus: string;
      rating: number;
    }) => {
      if (!user) return false;
      const existing = weeklyReviews.find((r) => r.id === input.id);
      const path = `users/${user.uid}/weeklyReviews/${input.id}`;
      try {
        if (existing) {
          await updateDoc(doc(db, 'users', user.uid, 'weeklyReviews', input.id), {
            totalStudyMins: clampInt(input.totalStudyMins, 0, 10000, 0),
            totalFocusMins: clampInt(input.totalFocusMins, 0, 10000, 0),
            tasksCompleted: clampInt(input.tasksCompleted, 0, 1000, 0),
            habitRate: clampInt(input.habitRate, 0, 100, 0),
            distractionsCount: clampInt(input.distractionsCount, 0, 1000, 0),
            wins: clampString(input.wins, 1000),
            bottlenecks: clampString(input.bottlenecks, 1000),
            nextWeekFocus: clampString(input.nextWeekFocus, 1000),
            rating: clampInt(input.rating, 1, 5, 4),
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'users', user.uid, 'weeklyReviews', input.id), {
            id: input.id,
            userId: user.uid,
            weekStart: input.weekStart,
            weekEnd: input.weekEnd,
            totalStudyMins: clampInt(input.totalStudyMins, 0, 10000, 0),
            totalFocusMins: clampInt(input.totalFocusMins, 0, 10000, 0),
            tasksCompleted: clampInt(input.tasksCompleted, 0, 1000, 0),
            habitRate: clampInt(input.habitRate, 0, 100, 0),
            distractionsCount: clampInt(input.distractionsCount, 0, 1000, 0),
            wins: clampString(input.wins, 1000),
            bottlenecks: clampString(input.bottlenecks, 1000),
            nextWeekFocus: clampString(input.nextWeekFocus, 1000),
            rating: clampInt(input.rating, 1, 5, 4),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        pushToast('success', 'Weekly review saved', `${input.id}`);
        return true;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.WRITE, path);
        pushToast('error', 'Could not save weekly review');
        return false;
      }
    },
    [user, weeklyReviews, pushToast]
  );

  // CDI Reading Passage Attempts CRUD + linked Reading StudySession
  const saveReadingAttempt = useCallback(
    async (input: {
      passageId: string;
      passageTitle: string;
      passagePart: 1 | 2 | 3;
      mode: ReadingMode;
      score: number;
      total: number;
      band: number;
      durationSecs: number;
      answers: Record<string, string>;
      wrongIds: string[];
    }): Promise<ReadingAttempt | null> => {
      if (!user) return null;
      const id = makeSafeId('read');
      const date = todayISO();
      const path = `users/${user.uid}/readingAttempts/${id}`;
      const safeTotal = clampInt(input.total, 1, 20, 13);
      const safeScore = clampInt(input.score, 0, safeTotal, 0);
      const safePart = ([1, 2, 3].includes(input.passagePart) ? input.passagePart : 1) as 1 | 2 | 3;
      const safeMode: ReadingMode = input.mode === 'exam' ? 'exam' : 'practice';
      const safeBand = clampBand(input.band, 4.0);
      const safeDurationSecs = clampInt(input.durationSecs, 0, 7200, 60);

      const cleanAnswers: Record<string, string> = {};
      for (const [k, v] of Object.entries(input.answers).slice(0, 20)) {
        const key = clampString(k, 10);
        if (key) {
          cleanAnswers[key] = clampString(v, 120);
        }
      }
      const cleanWrongIds = Array.isArray(input.wrongIds)
        ? input.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 20)
        : [];

      const recordData = {
        id,
        userId: user.uid,
        passageId: clampString(input.passageId, 80, 'passage'),
        passageTitle: clampString(input.passageTitle, 140, 'IELTS Reading Passage'),
        passagePart: safePart,
        mode: safeMode,
        score: safeScore,
        total: safeTotal,
        band: safeBand,
        durationSecs: safeDurationSecs,
        date,
        answers: cleanAnswers,
        wrongIds: cleanWrongIds,
      };

      try {
        await setDoc(doc(db, 'users', user.uid, 'readingAttempts', id), {
          ...recordData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        // Interconnected productivity: log linked Reading study session
        const pct = Math.round((safeScore / safeTotal) * 100);
        const modeLabel = safeMode === 'exam' ? 'Exam' : 'Practice';
        await addStudySession({
          skill: 'Reading',
          topic: clampString(`CDI Reading (${modeLabel}): ${recordData.passageTitle}`, 140),
          durationMins: Math.max(1, Math.round(safeDurationSecs / 60)),
          date,
          quality: pct >= 75 ? 5 : pct >= 55 ? 4 : 3,
          notes: `Scored ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)}) in ${modeLabel} mode.`,
          sourceFocusId: id,
        });

        pushToast(
          'success',
          'Reading passage submitted',
          `${recordData.passageTitle} · ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)})`
        );
        return recordData;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save reading attempt');
        return null;
      }
    },
    [user, addStudySession, pushToast]
  );

  const deleteReadingAttempt = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/readingAttempts/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'readingAttempts', id));
        pushToast('info', 'Reading attempt deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete reading attempt');
      }
    },
    [user, pushToast]
  );

  // Full Reading Mock (40 Qs, 3 Passages) CRUD + linked Reading StudySession
  const saveReadingMockAttempt = useCallback(
    async (input: {
      mockId: string;
      mockTitle: string;
      mode: ReadingMode;
      score: number;
      total: number;
      p1Score: number;
      p2Score: number;
      p3Score: number;
      band: number;
      durationSecs: number;
      answers: Record<string, string>;
      wrongIds: string[];
    }): Promise<ReadingMockAttempt | null> => {
      if (!user) return null;
      const id = makeSafeId('rmock');
      const date = todayISO();
      const path = `users/${user.uid}/readingMockAttempts/${id}`;
      const safeTotal = clampInt(input.total, 1, 40, 40);
      const safeScore = clampInt(input.score, 0, safeTotal, 0);
      const safeP1 = clampInt(input.p1Score, 0, 20, 0);
      const safeP2 = clampInt(input.p2Score, 0, 20, 0);
      const safeP3 = clampInt(input.p3Score, 0, 20, 0);
      const safeMode: ReadingMode = input.mode === 'exam' ? 'exam' : 'practice';
      const safeBand = clampBand(input.band, 4.0);
      const safeDurationSecs = clampInt(input.durationSecs, 0, 10800, 60);

      const cleanAnswers: Record<string, string> = {};
      for (const [k, v] of Object.entries(input.answers).slice(0, 40)) {
        const key = clampString(k, 10);
        if (key) {
          cleanAnswers[key] = clampString(v, 120);
        }
      }
      const cleanWrongIds = Array.isArray(input.wrongIds)
        ? input.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 40)
        : [];

      const recordData = {
        id,
        userId: user.uid,
        mockId: clampString(input.mockId, 80, 'mock'),
        mockTitle: clampString(input.mockTitle, 140, 'IELTS Full Reading Mock'),
        mode: safeMode,
        score: safeScore,
        total: safeTotal,
        p1Score: safeP1,
        p2Score: safeP2,
        p3Score: safeP3,
        band: safeBand,
        durationSecs: safeDurationSecs,
        date,
        answers: cleanAnswers,
        wrongIds: cleanWrongIds,
      };

      try {
        await setDoc(doc(db, 'users', user.uid, 'readingMockAttempts', id), {
          ...recordData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const pct = Math.round((safeScore / safeTotal) * 100);
        const modeLabel = safeMode === 'exam' ? 'Exam' : 'Practice';
        await addStudySession({
          skill: 'Reading',
          topic: clampString(`Full Reading Mock (${modeLabel}): ${recordData.mockTitle}`, 140),
          durationMins: Math.max(1, Math.round(safeDurationSecs / 60)),
          date,
          quality: pct >= 75 ? 5 : pct >= 55 ? 4 : 3,
          notes: `Scored ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)} · P1:${safeP1}, P2:${safeP2}, P3:${safeP3}) in ${modeLabel} mode.`,
          sourceFocusId: id,
        });

        pushToast(
          'success',
          'Full Reading Mock submitted',
          `${recordData.mockTitle} · ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)})`
        );
        return recordData;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save full mock attempt');
        return null;
      }
    },
    [user, addStudySession, pushToast]
  );

  const deleteReadingMockAttempt = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/readingMockAttempts/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'readingMockAttempts', id));
        pushToast('info', 'Full mock attempt deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete full mock attempt');
      }
    },
    [user, pushToast]
  );

  // Full Listening Mock (40 Qs, 4 Parts) CRUD + linked Listening StudySession
  const saveListeningMockAttempt = useCallback(
    async (input: {
      mockId: string;
      mockTitle: string;
      mode: ReadingMode;
      score: number;
      total: number;
      p1Score: number;
      p2Score: number;
      p3Score: number;
      p4Score: number;
      band: number;
      durationSecs: number;
      answers: Record<string, string>;
      wrongIds: string[];
    }): Promise<ListeningMockAttempt | null> => {
      if (!user) return null;
      const id = makeSafeId('lmock');
      const date = todayISO();
      const path = `users/${user.uid}/listeningMockAttempts/${id}`;
      const safeTotal = clampInt(input.total, 1, 60, 40);
      const safeScore = clampInt(input.score, 0, safeTotal, 0);
      const safeP1 = clampInt(input.p1Score, 0, 20, 0);
      const safeP2 = clampInt(input.p2Score, 0, 20, 0);
      const safeP3 = clampInt(input.p3Score, 0, 20, 0);
      const safeP4 = clampInt(input.p4Score, 0, 20, 0);
      const safeMode: ReadingMode = input.mode === 'exam' ? 'exam' : 'practice';
      const safeBand = clampBand(input.band, 4.0);
      const safeDurationSecs = clampInt(input.durationSecs, 0, 10800, 60);

      const cleanAnswers: Record<string, string> = {};
      for (const [k, v] of Object.entries(input.answers).slice(0, 60)) {
        const key = clampString(k, 10);
        if (key) {
          cleanAnswers[key] = clampString(v, 120);
        }
      }
      const cleanWrongIds = Array.isArray(input.wrongIds)
        ? input.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 60)
        : [];

      const recordData = {
        id,
        userId: user.uid,
        mockId: clampString(input.mockId, 80, 'listening-mock'),
        mockTitle: clampString(input.mockTitle, 140, 'IELTS Full Listening Mock'),
        mode: safeMode,
        score: safeScore,
        total: safeTotal,
        p1Score: safeP1,
        p2Score: safeP2,
        p3Score: safeP3,
        p4Score: safeP4,
        band: safeBand,
        durationSecs: safeDurationSecs,
        date,
        answers: cleanAnswers,
        wrongIds: cleanWrongIds,
      };

      try {
        await setDoc(doc(db, 'users', user.uid, 'listeningMockAttempts', id), {
          ...recordData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const pct = Math.round((safeScore / safeTotal) * 100);
        const modeLabel = safeMode === 'exam' ? 'Exam' : 'Practice';
        await addStudySession({
          skill: 'Listening',
          topic: clampString(`Full Listening Mock (${modeLabel}): ${recordData.mockTitle}`, 140),
          durationMins: Math.max(1, Math.round(safeDurationSecs / 60)),
          date,
          quality: pct >= 75 ? 5 : pct >= 55 ? 4 : 3,
          notes: `Scored ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)} · P1:${safeP1}, P2:${safeP2}, P3:${safeP3}, P4:${safeP4}) in ${modeLabel} mode.`,
          sourceFocusId: id,
        });

        pushToast(
          'success',
          'Listening Mock submitted',
          `${recordData.mockTitle} · ${safeScore}/${safeTotal} (Band ${safeBand.toFixed(1)})`
        );
        return recordData;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save listening mock attempt');
        return null;
      }
    },
    [user, addStudySession, pushToast]
  );

  const deleteListeningMockAttempt = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/listeningMockAttempts/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'listeningMockAttempts', id));
        pushToast('info', 'Listening mock attempt deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete listening mock attempt');
      }
    },
    [user, pushToast]
  );

  // Article Library & Vocabulary CRUD
  const addArticle = useCallback(
    async (input: {
      title: string;
      subtitle: string;
      category: string;
      level: ArticleLevel;
      sourceType: ArticleSourceType;
      pdfUrl?: string;
      paragraphs: string[];
    }): Promise<ArticleItem | null> => {
      if (!user) return null;
      const title = clampString(input.title, 180);
      if (!title) {
        pushToast('error', 'Title required', 'Please enter an article title.');
        return null;
      }
      const cleanParagraphs = input.paragraphs
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
        .slice(0, 150);
      if (cleanParagraphs.length === 0) {
        pushToast('error', 'Article content required', 'Please add at least one paragraph.');
        return null;
      }

      const id = makeSafeId('art');
      const path = `users/${user.uid}/articles/${id}`;
      const wordCount = clampInt(countWords(cleanParagraphs.join(' ')), 1, 100000, 100);
      const estimatedMins = clampInt(estimateReadingMinutes(wordCount), 1, 600, 1);
      const safeLevel: ArticleLevel = (['B1', 'B2', 'B2–C1', 'C1', 'C2', 'IELTS'] as const).includes(input.level)
        ? input.level
        : 'B2–C1';
      const safeSource: ArticleSourceType = (['pdf', 'docx', 'txt', 'manual'] as const).includes(input.sourceType)
        ? input.sourceType
        : 'manual';

      const docBody: Omit<ArticleItem, 'createdAt' | 'updatedAt'> = {
        id,
        userId: user.uid,
        title,
        subtitle: clampString(input.subtitle, 260),
        category: clampString(input.category, 60, 'General Reading'),
        level: safeLevel,
        sourceType: safeSource,
        pdfUrl: clampString(input.pdfUrl ?? '', 300),
        paragraphs: cleanParagraphs,
        collocations: [],
        prompts: [],
        highlights: [],
        bookmarks: [],
        comprehension: {
          summary: '',
          mainIdeas: [],
          notes: '',
          promptResponses: {},
          understanding: 0,
        },
        wordCount,
        estimatedMins,
        readingProgress: 0,
        timeSpentMins: 0,
        favorite: false,
        completed: false,
        isBuiltIn: false,
        addedDate: todayISO(),
        lastReadDate: '',
        completedDate: '',
      };

      try {
        await setDoc(doc(db, 'users', user.uid, 'articles', id), {
          ...docBody,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Article added to library', title);
        return docBody;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save article');
        return null;
      }
    },
    [user, pushToast]
  );

  const updateArticleMeta = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<
          ArticleItem,
          'title' | 'subtitle' | 'category' | 'level' | 'paragraphs' | 'favorite' | 'completed' | 'readingProgress'
        >
      >
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/articles/${id}`;
      const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };

      if (patch.title !== undefined) {
        const cleanTitle = clampString(patch.title, 180);
        if (!cleanTitle) {
          pushToast('error', 'Title required');
          return;
        }
        payload.title = cleanTitle;
      }
      if (patch.subtitle !== undefined) payload.subtitle = clampString(patch.subtitle, 260);
      if (patch.category !== undefined) payload.category = clampString(patch.category, 60, 'General Reading');
      if (patch.level !== undefined) {
        payload.level = (['B1', 'B2', 'B2–C1', 'C1', 'C2', 'IELTS'] as const).includes(patch.level)
          ? patch.level
          : 'B2–C1';
      }
      if (patch.paragraphs !== undefined) {
        const cleanParagraphs = patch.paragraphs
          .map((p) => p.trim())
          .filter((p) => p.length > 0)
          .slice(0, 150);
        if (cleanParagraphs.length === 0) {
          pushToast('error', 'At least one paragraph is required');
          return;
        }
        const wc = clampInt(countWords(cleanParagraphs.join(' ')), 1, 100000, 100);
        payload.paragraphs = cleanParagraphs;
        payload.wordCount = wc;
        payload.estimatedMins = clampInt(estimateReadingMinutes(wc), 1, 600, 1);
      }
      if (patch.favorite !== undefined) payload.favorite = Boolean(patch.favorite);
      if (patch.readingProgress !== undefined) {
        payload.readingProgress = clampInt(patch.readingProgress, 0, 100, 0);
      }
      if (patch.completed !== undefined) {
        payload.completed = Boolean(patch.completed);
        if (patch.completed) {
          payload.completedDate = todayISO();
          payload.readingProgress = 100;
        } else {
          payload.completedDate = '';
        }
      }

      try {
        await updateDoc(doc(db, 'users', user.uid, 'articles', id), payload);
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update article');
      }
    },
    [user, pushToast]
  );

  const saveArticleReaderState = useCallback(
    async (
      id: string,
      patch: {
        highlights?: ArticleHighlight[];
        bookmarks?: ArticleBookmark[];
        comprehension?: ArticleComprehension;
        readingProgress?: number;
        favorite?: boolean;
        completed?: boolean;
        lastReadDate?: string;
        completedDate?: string;
      }
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/articles/${id}`;
      const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };

      if (patch.highlights !== undefined) {
        payload.highlights = patch.highlights.slice(0, 200).map((h) => ({
          id: clampString(h.id, 64, makeSafeId('hl')),
          paragraphIndex: clampInt(h.paragraphIndex, 0, 200, 0),
          text: clampString(h.text, 600, 'Highlight'),
          color: (['amber', 'violet', 'emerald', 'blue'] as const).includes(h.color) ? h.color : 'amber',
          note: clampString(h.note, 500),
          createdDate: isValidDateStr(h.createdDate) ? h.createdDate : todayISO(),
        }));
      }

      if (patch.bookmarks !== undefined) {
        payload.bookmarks = patch.bookmarks.slice(0, 100).map((b) => ({
          id: clampString(b.id, 64, makeSafeId('bm')),
          paragraphIndex: clampInt(b.paragraphIndex, 0, 200, 0),
          excerpt: clampString(b.excerpt, 200),
          label: clampString(b.label, 120, `Paragraph ${b.paragraphIndex + 1}`),
          createdDate: isValidDateStr(b.createdDate) ? b.createdDate : todayISO(),
        }));
      }

      if (patch.comprehension !== undefined) {
        const cleanResponses: Record<string, string> = {};
        if (patch.comprehension.promptResponses && typeof patch.comprehension.promptResponses === 'object') {
          for (const [k, v] of Object.entries(patch.comprehension.promptResponses).slice(0, 20)) {
            const key = clampString(k, 40);
            if (key) cleanResponses[key] = clampString(v, 2000);
          }
        }
        payload.comprehension = {
          summary: clampString(patch.comprehension.summary, 4000),
          mainIdeas: Array.isArray(patch.comprehension.mainIdeas)
            ? patch.comprehension.mainIdeas.map((m) => clampString(m, 300)).filter(Boolean).slice(0, 30)
            : [],
          notes: clampString(patch.comprehension.notes, 6000),
          promptResponses: cleanResponses,
          understanding: clampInt(patch.comprehension.understanding, 0, 5, 0),
        };
      }

      if (patch.readingProgress !== undefined) {
        payload.readingProgress = clampInt(patch.readingProgress, 0, 100, 0);
      }
      if (patch.favorite !== undefined) payload.favorite = Boolean(patch.favorite);
      if (patch.completed !== undefined) payload.completed = Boolean(patch.completed);
      if (patch.lastReadDate !== undefined) {
        payload.lastReadDate =
          patch.lastReadDate === '' || isValidDateStr(patch.lastReadDate) ? patch.lastReadDate : todayISO();
      }
      if (patch.completedDate !== undefined) {
        payload.completedDate =
          patch.completedDate === '' || isValidDateStr(patch.completedDate) ? patch.completedDate : todayISO();
      }

      try {
        await updateDoc(doc(db, 'users', user.uid, 'articles', id), payload);
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not save reader progress');
      }
    },
    [user, pushToast]
  );

  const deleteArticle = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/articles/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'articles', id));
        pushToast('info', 'Article deleted');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete article');
      }
    },
    [user, pushToast]
  );

  const logArticleReadingSession = useCallback(
    async (input: {
      articleId: string;
      articleTitle: string;
      category: string;
      minutes: number;
      progressAfter: number;
      markCompleted?: boolean;
    }) => {
      if (!user) return;
      const existing = articles.find((a) => a.id === input.articleId);
      const mins = clampInt(input.minutes, 1, 600, 5);
      const progress = clampInt(input.progressAfter, 0, 100, existing?.readingProgress ?? 0);
      const completed = Boolean(input.markCompleted || progress >= 100 || existing?.completed);
      const date = todayISO();
      const logId = makeSafeId('artlog');
      const logPath = `users/${user.uid}/articleLogs/${logId}`;

      try {
        await setDoc(doc(db, 'users', user.uid, 'articleLogs', logId), {
          id: logId,
          userId: user.uid,
          articleId: clampString(input.articleId, 128, 'article'),
          articleTitle: clampString(input.articleTitle, 180, 'Article'),
          category: clampString(input.category, 60, 'General Reading'),
          minutes: mins,
          progressAfter: completed ? 100 : progress,
          completed,
          date,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        if (existing) {
          const nextSpent = clampInt(existing.timeSpentMins + mins, 0, 10000, mins);
          const nextProg = completed ? 100 : Math.max(existing.readingProgress, progress);
          await updateDoc(doc(db, 'users', user.uid, 'articles', existing.id), {
            timeSpentMins: nextSpent,
            readingProgress: nextProg,
            lastReadDate: date,
            completed,
            completedDate: completed ? existing.completedDate || date : '',
            updatedAt: serverTimestamp(),
          });
        }

        await addStudySession({
          skill: 'Reading',
          topic: clampString(`Article: ${input.articleTitle}`, 140),
          durationMins: mins,
          date,
          quality: completed ? 5 : 4,
          notes: `${input.category} · Progress ${completed ? 100 : progress}%`,
          sourceFocusId: logId,
        });

        pushToast(
          'success',
          completed ? 'Article completed & logged' : 'Reading session logged',
          `${input.articleTitle} · +${mins}m`
        );
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, logPath);
        pushToast('error', 'Could not log article reading');
      }
    },
    [user, articles, addStudySession, pushToast]
  );

  const restoreCuratedArticles = useCallback(async () => {
    if (!user) return;
    const uid = user.uid;
    const existingArtIds = new Set(articles.map((a) => a.id));
    const existingVocIds = new Set(vocabCards.map((v) => v.id));
    const today = todayISO();
    const ops: Array<{ col: string; id: string; data: Record<string, unknown> }> = [];

    for (const seed of CURATED_ARTICLES) {
      if (!existingArtIds.has(seed.id)) {
        ops.push({
          col: 'articles',
          id: seed.id,
          data: {
            ...buildSeededArticleDoc(seed, uid, today),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }
    }

    for (const vSeed of CURATED_VOCAB_CARDS) {
      if (!existingVocIds.has(vSeed.id)) {
        ops.push({
          col: 'vocabCards',
          id: vSeed.id,
          data: {
            ...buildSeededVocabDoc(vSeed, uid, today),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }
    }

    if (ops.length === 0) {
      pushToast('info', 'Curated library intact', 'All 10 articles and 60 vocabulary cards are already present.');
      return;
    }

    try {
      for (let i = 0; i < ops.length; i += 400) {
        const batch = writeBatch(db);
        for (const op of ops.slice(i, i + 400)) {
          batch.set(doc(db, 'users', uid, op.col, op.id), op.data);
        }
        await batch.commit();
      }
      pushToast('success', 'Curated library restored', `Added ${ops.length} missing curated items.`);
    } catch (err) {
      if (isPermissionError(err)) handleFirestoreError(err, OperationType.WRITE, `users/${uid}/articles`);
      pushToast('error', 'Could not restore curated articles');
    }
  }, [user, articles, vocabCards, pushToast]);

  const addVocabCard = useCallback(
    async (input: {
      articleId: string;
      articleTitle: string;
      word: string;
      partOfSpeech: string;
      phonetic: string;
      uzbekMeaning: string;
      englishDefinition: string;
      synonyms: string[];
      exampleSentence: string;
      mastery?: VocabMastery;
    }): Promise<VocabCardItem | null> => {
      if (!user) return null;
      const word = clampString(input.word, 100);
      if (!word) {
        pushToast('error', 'Word required', 'Please enter a vocabulary word or phrase.');
        return null;
      }
      const fallbackMeaning = clampString(input.englishDefinition, 260, word);
      const uzbekMeaning = clampString(input.uzbekMeaning, 260, fallbackMeaning);
      const id = makeSafeId('voc');
      const path = `users/${user.uid}/vocabCards/${id}`;
      const safeMastery: VocabMastery = (['new', 'learning', 'mastered'] as const).includes(
        input.mastery ?? 'new'
      )
        ? (input.mastery ?? 'new')
        : 'new';

      const docBody: Omit<VocabCardItem, 'createdAt' | 'updatedAt'> = {
        id,
        userId: user.uid,
        articleId: clampString(input.articleId, 128),
        articleTitle: clampString(input.articleTitle, 180),
        word,
        partOfSpeech: clampString(input.partOfSpeech, 40, 'vocabulary'),
        phonetic: clampString(input.phonetic, 80),
        uzbekMeaning,
        englishDefinition: clampString(input.englishDefinition, 600),
        synonyms: Array.isArray(input.synonyms)
          ? input.synonyms.map((s) => clampString(s, 60)).filter(Boolean).slice(0, 20)
          : [],
        exampleSentence: clampString(input.exampleSentence, 600),
        mastery: safeMastery,
        reviewCount: 0,
        dateAdded: todayISO(),
      };

      try {
        await setDoc(doc(db, 'users', user.uid, 'vocabCards', id), {
          ...docBody,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast('success', 'Saved to Vocabulary Builder', `${word} — ${uzbekMeaning}`);
        return docBody;
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.CREATE, path);
        pushToast('error', 'Could not save vocabulary card');
        return null;
      }
    },
    [user, pushToast]
  );

  const updateVocabCard = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<
          VocabCardItem,
          | 'articleId'
          | 'articleTitle'
          | 'word'
          | 'partOfSpeech'
          | 'phonetic'
          | 'uzbekMeaning'
          | 'englishDefinition'
          | 'synonyms'
          | 'exampleSentence'
          | 'mastery'
          | 'reviewCount'
        >
      >
    ) => {
      if (!user) return;
      const path = `users/${user.uid}/vocabCards/${id}`;
      const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };

      if (patch.articleId !== undefined) payload.articleId = clampString(patch.articleId, 128);
      if (patch.articleTitle !== undefined) payload.articleTitle = clampString(patch.articleTitle, 180);
      if (patch.word !== undefined) {
        const cleanWord = clampString(patch.word, 100);
        if (!cleanWord) return;
        payload.word = cleanWord;
      }
      if (patch.partOfSpeech !== undefined) payload.partOfSpeech = clampString(patch.partOfSpeech, 40);
      if (patch.phonetic !== undefined) payload.phonetic = clampString(patch.phonetic, 80);
      if (patch.uzbekMeaning !== undefined) {
        const cleanUz = clampString(patch.uzbekMeaning, 260);
        if (!cleanUz) {
          pushToast('error', 'Uzbek meaning required');
          return;
        }
        payload.uzbekMeaning = cleanUz;
      }
      if (patch.englishDefinition !== undefined) {
        payload.englishDefinition = clampString(patch.englishDefinition, 600);
      }
      if (patch.synonyms !== undefined) {
        payload.synonyms = patch.synonyms.map((s) => clampString(s, 60)).filter(Boolean).slice(0, 20);
      }
      if (patch.exampleSentence !== undefined) {
        payload.exampleSentence = clampString(patch.exampleSentence, 600);
      }
      if (patch.mastery !== undefined) {
        payload.mastery = (['new', 'learning', 'mastered'] as const).includes(patch.mastery)
          ? patch.mastery
          : 'new';
      }
      if (patch.reviewCount !== undefined) {
        payload.reviewCount = clampInt(patch.reviewCount, 0, 10000, 0);
      }

      try {
        await updateDoc(doc(db, 'users', user.uid, 'vocabCards', id), payload);
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.UPDATE, path);
        pushToast('error', 'Could not update vocabulary card');
      }
    },
    [user, pushToast]
  );

  const cycleVocabMastery = useCallback(
    async (card: VocabCardItem, nextMastery?: VocabMastery) => {
      const order: VocabMastery[] = ['new', 'learning', 'mastered'];
      const target = nextMastery ?? order[(order.indexOf(card.mastery) + 1) % order.length];
      await updateVocabCard(card.id, {
        mastery: target,
        reviewCount: card.reviewCount + 1,
      });
    },
    [updateVocabCard]
  );

  const deleteVocabCard = useCallback(
    async (id: string) => {
      if (!user) return;
      const path = `users/${user.uid}/vocabCards/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'vocabCards', id));
        pushToast('info', 'Vocabulary card removed');
      } catch (err) {
        if (isPermissionError(err)) handleFirestoreError(err, OperationType.DELETE, path);
        pushToast('error', 'Could not delete vocabulary card');
      }
    },
    [user, pushToast]
  );

  // JSON Backup Export
  const buildBackupPayload = useCallback((): BackupPayload => {
    const stripTimestamps = <T extends { createdAt?: unknown; updatedAt?: unknown }>(list: T[]) =>
      list.map(({ createdAt: _c, updatedAt: _u, ...rest }) => rest);

    return {
      version: '2.1',
      exportedAt: new Date().toISOString(),
      profile: profile
        ? {
            displayName: profile.displayName,
            targetBand: profile.targetBand,
            examDate: profile.examDate,
            dailyStudyGoalMins: profile.dailyStudyGoalMins,
            dailyFocusGoalMins: profile.dailyFocusGoalMins,
            theme: profile.theme,
            widgetOrder: profile.widgetOrder,
            hiddenWidgets: profile.hiddenWidgets,
          }
        : {},
      studySessions: stripTimestamps(studySessions),
      mockTests: stripTimestamps(mockTests),
      habits: stripTimestamps(habits),
      tasks: stripTimestamps(tasks),
      focusSessions: stripTimestamps(focusSessions),
      distractions: stripTimestamps(distractions),
      goals: stripTimestamps(goals),
      weeklyReviews: stripTimestamps(weeklyReviews),
      readingAttempts: stripTimestamps(readingAttempts),
      readingMockAttempts: stripTimestamps(readingMockAttempts),
      listeningMockAttempts: stripTimestamps(listeningMockAttempts),
      articles: stripTimestamps(articles),
      vocabCards: stripTimestamps(vocabCards),
      articleLogs: stripTimestamps(articleLogs),
    };
  }, [
    profile,
    studySessions,
    mockTests,
    habits,
    tasks,
    focusSessions,
    distractions,
    goals,
    weeklyReviews,
    readingAttempts,
    readingMockAttempts,
    listeningMockAttempts,
    articles,
    vocabCards,
    articleLogs,
  ]);

  const restoreBackupJson = useCallback(
    async (rawText: string): Promise<{ imported: number; skipped: number } | null> => {
      if (!user) return null;
      const parsed = validateBackupJson(rawText);
      if (!parsed.valid || !parsed.data) {
        pushToast('error', 'Invalid backup file', parsed.error);
        return null;
      }

      const data = parsed.data;
      const uid = user.uid;
      let imported = 0;
      let skipped = 0;

      const existingIds = {
        studySessions: new Set(studySessions.map((x) => x.id)),
        mockTests: new Set(mockTests.map((x) => x.id)),
        habits: new Set(habits.map((x) => x.id)),
        tasks: new Set(tasks.map((x) => x.id)),
        focusSessions: new Set(focusSessions.map((x) => x.id)),
        distractions: new Set(distractions.map((x) => x.id)),
        goals: new Set(goals.map((x) => x.id)),
        weeklyReviews: new Set(weeklyReviews.map((x) => x.id)),
        readingAttempts: new Set(readingAttempts.map((x) => x.id)),
        readingMockAttempts: new Set(readingMockAttempts.map((x) => x.id)),
        listeningMockAttempts: new Set(listeningMockAttempts.map((x) => x.id)),
        articles: new Set(articles.map((x) => x.id)),
        vocabCards: new Set(vocabCards.map((x) => x.id)),
        articleLogs: new Set(articleLogs.map((x) => x.id)),
      };

      const batchOps: Array<{ col: string; id: string; docData: Record<string, unknown> }> = [];

      for (const s of data.studySessions) {
        if (existingIds.studySessions.has(s.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'studySessions',
          id: s.id,
          docData: {
            id: s.id,
            userId: uid,
            skill: ['Listening', 'Reading', 'Writing', 'Speaking', 'Vocabulary', 'Grammar'].includes(s.skill)
              ? s.skill
              : 'Reading',
            topic: clampString(s.topic, 140, 'Imported Study Session'),
            durationMins: clampInt(s.durationMins, 1, 600, 30),
            date: isValidDateStr(s.date) ? s.date : todayISO(),
            quality: clampInt(s.quality, 1, 5, 4),
            notes: clampString(s.notes, 1000),
            sourceFocusId: clampString(s.sourceFocusId ?? '', 128),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const m of data.mockTests) {
        if (existingIds.mockTests.has(m.id)) {
          skipped++;
          continue;
        }
        const l = clampBand(m.listening, 6);
        const r = clampBand(m.reading, 6);
        const w = clampBand(m.writing, 6);
        const s = clampBand(m.speaking, 6);
        batchOps.push({
          col: 'mockTests',
          id: m.id,
          docData: {
            id: m.id,
            userId: uid,
            title: clampString(m.title, 120, 'Imported Mock'),
            date: isValidDateStr(m.date) ? m.date : todayISO(),
            listening: l,
            reading: r,
            writing: w,
            speaking: s,
            overall: roundIeltsOverall(l, r, w, s),
            notes: clampString(m.notes, 1000),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const h of data.habits) {
        if (existingIds.habits.has(h.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'habits',
          id: h.id,
          docData: {
            id: h.id,
            userId: uid,
            title: clampString(h.title, 100, 'Habit'),
            category: ['IELTS', 'Mindset', 'Health', 'Discipline'].includes(h.category)
              ? h.category
              : 'IELTS',
            targetPerWeek: clampInt(h.targetPerWeek, 1, 7, 5),
            completedDates: Array.isArray(h.completedDates)
              ? h.completedDates.filter((d) => isValidDateStr(d)).slice(-400)
              : [],
            archived: Boolean(h.archived),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const t of data.tasks) {
        if (existingIds.tasks.has(t.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'tasks',
          id: t.id,
          docData: {
            id: t.id,
            userId: uid,
            title: clampString(t.title, 140, 'Task'),
            skill: ['Listening', 'Reading', 'Writing', 'Speaking', 'General'].includes(t.skill)
              ? t.skill
              : 'General',
            priority: ['high', 'medium', 'low'].includes(t.priority) ? t.priority : 'medium',
            dueDate: isValidDateStr(t.dueDate) ? t.dueDate : todayISO(),
            status: ['todo', 'in_progress', 'completed'].includes(t.status) ? t.status : 'todo',
            estimatedMins: clampInt(t.estimatedMins, 5, 480, 30),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const f of data.focusSessions) {
        if (existingIds.focusSessions.has(f.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'focusSessions',
          id: f.id,
          docData: {
            id: f.id,
            userId: uid,
            label: clampString(f.label, 120, 'Focus Session'),
            skill: ['Listening', 'Reading', 'Writing', 'Speaking', 'General'].includes(f.skill)
              ? f.skill
              : 'General',
            durationMins: clampInt(f.durationMins, 1, 240, 25),
            date: isValidDateStr(f.date) ? f.date : todayISO(),
            completed: Boolean(f.completed),
            distractionCount: clampInt(f.distractionCount, 0, 100, 0),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const d of data.distractions) {
        if (existingIds.distractions.has(d.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'distractions',
          id: d.id,
          docData: {
            id: d.id,
            userId: uid,
            trigger: clampString(d.trigger, 120, 'Distraction'),
            category: ['Social Media', 'Notifications', 'Procrastination', 'Environment', 'Fatigue'].includes(d.category)
              ? d.category
              : 'Notifications',
            severity: ['low', 'medium', 'high'].includes(d.severity) ? d.severity : 'medium',
            minutesLost: d.resisted ? 0 : clampInt(d.minutesLost, 1, 300, 10),
            resisted: Boolean(d.resisted),
            date: isValidDateStr(d.date) ? d.date : todayISO(),
            actionTaken: clampString(d.actionTaken, 300),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const g of data.goals) {
        if (existingIds.goals.has(g.id)) {
          skipped++;
          continue;
        }
        const targetVal = Math.max(1, Math.min(100000, Number(g.targetValue) || 1));
        const currVal = Math.max(0, Math.min(100000, Number(g.currentValue) || 0));
        batchOps.push({
          col: 'goals',
          id: g.id,
          docData: {
            id: g.id,
            userId: uid,
            title: clampString(g.title, 120, 'Goal'),
            category: ['Band Target', 'Vocabulary', 'Practice Volume', 'Discipline'].includes(g.category)
              ? g.category
              : 'Band Target',
            currentValue: currVal,
            targetValue: targetVal,
            unit: clampString(g.unit, 30, 'units'),
            deadline: isValidDateStr(g.deadline) ? g.deadline : shiftDaysISO(todayISO(), 30),
            status: currVal >= targetVal ? 'completed' : 'active',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const w of data.weeklyReviews) {
        if (existingIds.weeklyReviews.has(w.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'weeklyReviews',
          id: w.id,
          docData: {
            id: w.id,
            userId: uid,
            weekStart: isValidDateStr(w.weekStart) ? w.weekStart : todayISO(),
            weekEnd: isValidDateStr(w.weekEnd) ? w.weekEnd : todayISO(),
            totalStudyMins: clampInt(w.totalStudyMins, 0, 10000, 0),
            totalFocusMins: clampInt(w.totalFocusMins, 0, 10000, 0),
            tasksCompleted: clampInt(w.tasksCompleted, 0, 1000, 0),
            habitRate: clampInt(w.habitRate, 0, 100, 0),
            distractionsCount: clampInt(w.distractionsCount, 0, 1000, 0),
            wins: clampString(w.wins, 1000),
            bottlenecks: clampString(w.bottlenecks, 1000),
            nextWeekFocus: clampString(w.nextWeekFocus, 1000),
            rating: clampInt(w.rating, 1, 5, 4),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const r of data.readingAttempts ?? []) {
        if (existingIds.readingAttempts.has(r.id)) {
          skipped++;
          continue;
        }
        const safeAnswers: Record<string, string> = {};
        if (r.answers && typeof r.answers === 'object') {
          for (const [k, v] of Object.entries(r.answers).slice(0, 20)) {
            const key = clampString(k, 10);
            if (key) safeAnswers[key] = clampString(v, 120);
          }
        }
        batchOps.push({
          col: 'readingAttempts',
          id: r.id,
          docData: {
            id: r.id,
            userId: uid,
            passageId: clampString(r.passageId, 80, 'passage'),
            passageTitle: clampString(r.passageTitle, 140, 'IELTS Reading Passage'),
            passagePart: [1, 2, 3].includes(Number(r.passagePart)) ? Number(r.passagePart) : 1,
            mode: r.mode === 'exam' ? 'exam' : 'practice',
            score: clampInt(r.score, 0, 20, 0),
            total: clampInt(r.total, 1, 20, 13),
            band: clampBand(r.band, 4.0),
            durationSecs: clampInt(r.durationSecs, 0, 7200, 60),
            date: isValidDateStr(r.date) ? r.date : todayISO(),
            answers: safeAnswers,
            wrongIds: Array.isArray(r.wrongIds)
              ? r.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 20)
              : [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const rm of data.readingMockAttempts ?? []) {
        if (existingIds.readingMockAttempts.has(rm.id)) {
          skipped++;
          continue;
        }
        const safeAnswers: Record<string, string> = {};
        if (rm.answers && typeof rm.answers === 'object') {
          for (const [k, v] of Object.entries(rm.answers).slice(0, 40)) {
            const key = clampString(k, 10);
            if (key) safeAnswers[key] = clampString(v, 120);
          }
        }
        batchOps.push({
          col: 'readingMockAttempts',
          id: rm.id,
          docData: {
            id: rm.id,
            userId: uid,
            mockId: clampString(rm.mockId, 80, 'mock'),
            mockTitle: clampString(rm.mockTitle, 140, 'IELTS Full Reading Mock'),
            mode: rm.mode === 'exam' ? 'exam' : 'practice',
            score: clampInt(rm.score, 0, 40, 0),
            total: clampInt(rm.total, 1, 40, 40),
            p1Score: clampInt(rm.p1Score, 0, 20, 0),
            p2Score: clampInt(rm.p2Score, 0, 20, 0),
            p3Score: clampInt(rm.p3Score, 0, 20, 0),
            band: clampBand(rm.band, 4.0),
            durationSecs: clampInt(rm.durationSecs, 0, 10800, 60),
            date: isValidDateStr(rm.date) ? rm.date : todayISO(),
            answers: safeAnswers,
            wrongIds: Array.isArray(rm.wrongIds)
              ? rm.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 40)
              : [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const lm of data.listeningMockAttempts ?? []) {
        if (existingIds.listeningMockAttempts.has(lm.id)) {
          skipped++;
          continue;
        }
        const safeAnswers: Record<string, string> = {};
        if (lm.answers && typeof lm.answers === 'object') {
          for (const [k, v] of Object.entries(lm.answers).slice(0, 60)) {
            const key = clampString(k, 10);
            if (key) safeAnswers[key] = clampString(v, 120);
          }
        }
        batchOps.push({
          col: 'listeningMockAttempts',
          id: lm.id,
          docData: {
            id: lm.id,
            userId: uid,
            mockId: clampString(lm.mockId, 80, 'listening-mock'),
            mockTitle: clampString(lm.mockTitle, 140, 'IELTS Full Listening Mock'),
            mode: lm.mode === 'exam' ? 'exam' : 'practice',
            score: clampInt(lm.score, 0, 60, 0),
            total: clampInt(lm.total, 1, 60, 40),
            p1Score: clampInt(lm.p1Score, 0, 20, 0),
            p2Score: clampInt(lm.p2Score, 0, 20, 0),
            p3Score: clampInt(lm.p3Score, 0, 20, 0),
            p4Score: clampInt(lm.p4Score, 0, 20, 0),
            band: clampBand(lm.band, 4.0),
            durationSecs: clampInt(lm.durationSecs, 0, 10800, 60),
            date: isValidDateStr(lm.date) ? lm.date : todayISO(),
            answers: safeAnswers,
            wrongIds: Array.isArray(lm.wrongIds)
              ? lm.wrongIds.map((w) => clampString(String(w), 10)).filter(Boolean).slice(0, 60)
              : [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const art of data.articles ?? []) {
        if (existingIds.articles.has(art.id)) {
          skipped++;
          continue;
        }
        const safeParagraphs = Array.isArray(art.paragraphs)
          ? art.paragraphs.map((p) => String(p).trim()).filter(Boolean).slice(0, 150)
          : [];
        if (safeParagraphs.length === 0) continue;
        const wc = clampInt(art.wordCount ?? countWords(safeParagraphs.join(' ')), 1, 100000, 100);
        batchOps.push({
          col: 'articles',
          id: art.id,
          docData: {
            id: art.id,
            userId: uid,
            title: clampString(art.title, 180, 'Imported Article'),
            subtitle: clampString(art.subtitle, 260),
            category: clampString(art.category, 60, 'General Reading'),
            level: (['B1', 'B2', 'B2–C1', 'C1', 'C2', 'IELTS'] as const).includes(art.level) ? art.level : 'B2–C1',
            sourceType: (['pdf', 'docx', 'txt', 'manual'] as const).includes(art.sourceType) ? art.sourceType : 'manual',
            pdfUrl: clampString(art.pdfUrl ?? '', 300),
            paragraphs: safeParagraphs,
            collocations: Array.isArray(art.collocations) ? art.collocations.slice(0, 30) : [],
            prompts: Array.isArray(art.prompts) ? art.prompts.slice(0, 20) : [],
            highlights: Array.isArray(art.highlights) ? art.highlights.slice(0, 200) : [],
            bookmarks: Array.isArray(art.bookmarks) ? art.bookmarks.slice(0, 100) : [],
            comprehension: {
              summary: clampString(art.comprehension?.summary ?? '', 4000),
              mainIdeas: Array.isArray(art.comprehension?.mainIdeas)
                ? art.comprehension.mainIdeas.map((m) => clampString(m, 300)).filter(Boolean).slice(0, 30)
                : [],
              notes: clampString(art.comprehension?.notes ?? '', 6000),
              promptResponses:
                art.comprehension?.promptResponses && typeof art.comprehension.promptResponses === 'object'
                  ? art.comprehension.promptResponses
                  : {},
              understanding: clampInt(art.comprehension?.understanding ?? 0, 0, 5, 0),
            },
            wordCount: wc,
            estimatedMins: clampInt(art.estimatedMins ?? estimateReadingMinutes(wc), 1, 600, 1),
            readingProgress: clampInt(art.readingProgress, 0, 100, 0),
            timeSpentMins: clampInt(art.timeSpentMins, 0, 10000, 0),
            favorite: Boolean(art.favorite),
            completed: Boolean(art.completed),
            isBuiltIn: Boolean(art.isBuiltIn),
            addedDate: isValidDateStr(art.addedDate) ? art.addedDate : todayISO(),
            lastReadDate: art.lastReadDate && isValidDateStr(art.lastReadDate) ? art.lastReadDate : '',
            completedDate: art.completedDate && isValidDateStr(art.completedDate) ? art.completedDate : '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const vc of data.vocabCards ?? []) {
        if (existingIds.vocabCards.has(vc.id)) {
          skipped++;
          continue;
        }
        const word = clampString(vc.word, 100);
        if (!word) continue;
        batchOps.push({
          col: 'vocabCards',
          id: vc.id,
          docData: {
            id: vc.id,
            userId: uid,
            articleId: clampString(vc.articleId, 128),
            articleTitle: clampString(vc.articleTitle, 180),
            word,
            partOfSpeech: clampString(vc.partOfSpeech, 40, 'vocabulary'),
            phonetic: clampString(vc.phonetic, 80),
            uzbekMeaning: clampString(vc.uzbekMeaning, 260, clampString(vc.englishDefinition, 260, word)),
            englishDefinition: clampString(vc.englishDefinition, 600),
            synonyms: Array.isArray(vc.synonyms)
              ? vc.synonyms.map((s) => clampString(s, 60)).filter(Boolean).slice(0, 20)
              : [],
            exampleSentence: clampString(vc.exampleSentence, 600),
            mastery: (['new', 'learning', 'mastered'] as const).includes(vc.mastery) ? vc.mastery : 'new',
            reviewCount: clampInt(vc.reviewCount, 0, 10000, 0),
            dateAdded: isValidDateStr(vc.dateAdded) ? vc.dateAdded : todayISO(),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      for (const al of data.articleLogs ?? []) {
        if (existingIds.articleLogs.has(al.id)) {
          skipped++;
          continue;
        }
        batchOps.push({
          col: 'articleLogs',
          id: al.id,
          docData: {
            id: al.id,
            userId: uid,
            articleId: clampString(al.articleId, 128, 'article'),
            articleTitle: clampString(al.articleTitle, 180, 'Article'),
            category: clampString(al.category, 60, 'General Reading'),
            minutes: clampInt(al.minutes, 1, 600, 5),
            progressAfter: clampInt(al.progressAfter, 0, 100, 0),
            completed: Boolean(al.completed),
            date: isValidDateStr(al.date) ? al.date : todayISO(),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
        });
      }

      try {
        // Chunk batches at 400 writes per Firestore limit
        for (let i = 0; i < batchOps.length; i += 400) {
          const slice = batchOps.slice(i, i + 400);
          const batch = writeBatch(db);
          for (const op of slice) {
            batch.set(doc(db, 'users', uid, op.col, op.id), op.docData);
          }
          await batch.commit();
          imported += slice.length;
        }

        if (data.profile && Object.keys(data.profile).length > 0) {
          await updateProfile({
            displayName: data.profile.displayName,
            targetBand: data.profile.targetBand,
            examDate: data.profile.examDate,
            dailyStudyGoalMins: data.profile.dailyStudyGoalMins,
            dailyFocusGoalMins: data.profile.dailyFocusGoalMins,
            theme: data.profile.theme,
            widgetOrder: data.profile.widgetOrder,
            hiddenWidgets: data.profile.hiddenWidgets,
          });
        }

        pushToast(
          'success',
          'Backup restored',
          `Imported ${imported} records (${skipped} duplicates skipped).`
        );
        return { imported, skipped };
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
        }
        pushToast('error', 'Restore failed', 'An error occurred while restoring your backup.');
        return null;
      }
    },
    [
      user,
      studySessions,
      mockTests,
      habits,
      tasks,
      focusSessions,
      distractions,
      goals,
      weeklyReviews,
      readingAttempts,
      readingMockAttempts,
      listeningMockAttempts,
      articles,
      vocabCards,
      articleLogs,
      updateProfile,
      pushToast,
    ]
  );

  return {
    user,
    authReady,
    loadingData,
    profile,
    theme,
    studySessions,
    mockTests,
    habits,
    tasks,
    focusSessions,
    distractions,
    goals,
    weeklyReviews,
    readingAttempts,
    readingMockAttempts,
    listeningMockAttempts,
    articles,
    vocabCards,
    articleLogs,
    toasts,
    pushToast,
    dismissToast,
    signInWithGoogle,
    logout,
    updateProfile,
    toggleTheme,
    addStudySession,
    updateStudySession,
    deleteStudySession,
    addMockTest,
    updateMockTest,
    deleteMockTest,
    addHabit,
    toggleHabitDate,
    updateHabit,
    deleteHabit,
    addTask,
    setTaskStatus,
    updateTask,
    deleteTask,
    completeFocusSession,
    deleteFocusSession,
    addDistraction,
    updateDistraction,
    deleteDistraction,
    addGoal,
    updateGoalProgress,
    updateGoal,
    deleteGoal,
    saveWeeklyReview,
    saveReadingAttempt,
    deleteReadingAttempt,
    saveReadingMockAttempt,
    deleteReadingMockAttempt,
    saveListeningMockAttempt,
    deleteListeningMockAttempt,
    addArticle,
    updateArticleMeta,
    saveArticleReaderState,
    deleteArticle,
    logArticleReadingSession,
    restoreCuratedArticles,
    addVocabCard,
    updateVocabCard,
    cycleVocabMastery,
    deleteVocabCard,
    buildBackupPayload,
    restoreBackupJson,
  };
}

export type IeltsStore = ReturnType<typeof useIeltsStore>;
