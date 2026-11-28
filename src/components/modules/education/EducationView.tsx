import React, { useState } from 'react';
import {
  BookOpenCheck,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowLeft,
  ChevronRight,
  HelpCircle,
  Award,
  RotateCcw,
  BookOpen,
  Check,
  X,
  AlertCircle,
  Trophy,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { StorageData, EducationalLesson, LessonQuizQuestion } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { storageService } from '../../../services/storageService';
import { NativeAdCard } from '../../common/NativeAdCard';
import { EDUCATIONAL_LESSONS } from '../../../data/educationData';

interface EducationViewProps {
  data: StorageData;
  onBackToDashboard: () => void;
}

export const EducationView: React.FC<EducationViewProps> = ({
  data,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();

  // Active category filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Active reading modal state
  const [activeLesson, setActiveLesson] = useState<EducationalLesson | null>(null);

  // Active quiz state within active lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [lessonCompletedBanner, setLessonCompletedBanner] = useState(false);

  const completedLessonIds = data.completedLessons || [];
  const quizScores = data.quizScores || {};

  const categories = [
    { id: 'all', labelEn: 'All Topics', labelBn: 'সকল বিষয়' },
    { id: 'cycle', labelEn: 'Cycle Phases', labelBn: 'সাইকেল পর্ব' },
    { id: 'hygiene', labelEn: 'Safe Hygiene', labelBn: 'নিরাপদ স্বাস্থ্যবিধি' },
    { id: 'hormones', labelEn: 'Hormones & Mood', labelBn: 'হরমোন ও মন' },
    { id: 'myths', labelEn: 'Myth Busting', labelBn: 'কুসংস্কার মুক্তি' },
    { id: 'cramps', labelEn: 'Cramp Care', labelBn: 'ব্যথা যত্ন' },
  ];

  const filteredLessons = EDUCATIONAL_LESSONS.filter((lesson) => {
    if (selectedCategory === 'all') return true;
    return lesson.category === selectedCategory;
  });

  const completionPercent = Math.round(
    (completedLessonIds.length / EDUCATIONAL_LESSONS.length) * 100
  );

  const handleOpenLesson = (lesson: EducationalLesson) => {
    setActiveLesson(lesson);
    setQuizAnswers({});
    setQuizSubmitted({});
    setLessonCompletedBanner(false);
  };

  const handleSelectQuizOption = (qId: string, optIndex: number) => {
    if (quizSubmitted[qId]) return; // locked once checked
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIndex }));
  };

  const handleVerifyAnswer = (q: LessonQuizQuestion) => {
    if (quizAnswers[q.id] === undefined) return;
    setQuizSubmitted((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleFinishLesson = () => {
    if (!activeLesson) return;

    // Calculate score
    let correctCount = 0;
    activeLesson.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / activeLesson.quiz.length) * 100);
    storageService.markLessonComplete(activeLesson.id, scorePercent);
    setLessonCompletedBanner(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-indigo-100/90 via-purple-50/80 to-rose-50/70 border border-indigo-200/60 shadow-xs relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToDashboard}
              className="p-1.5 rounded-xl bg-white/80 hover:bg-white text-slate-600 transition-colors cursor-pointer mr-1"
              title={language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <Badge variant="purple">
              <BookOpenCheck className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              {language === 'bn' ? 'মাসিক শিক্ষা ও কুইজ' : 'Menstrual Education Hub'}
            </Badge>
            <span className="text-xs font-semibold text-indigo-700/90 bg-indigo-50/80 px-2.5 py-0.5 rounded-full border border-indigo-200/60">
              {language === 'bn' ? 'সহজ বাংলা পাঠ ও পরীক্ষা' : 'Illustrated Lessons & Quizzes'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            {language === 'bn'
              ? 'মাসিক স্বাস্থ্য শিক্ষা ও আত্মবিশ্বাস কেন্দ্র'
              : 'Menstrual Literacy & Confidence Academy'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'সহজ ও বিজ্ঞানসম্মত পাঠের মাধ্যমে মাসিক চক্র, নিরাপদ প্যাড ব্যবহার এবং হরমোনের যত্ন শিখুন। প্রতিটি পাঠ শেষে কুইজে অংশ নিয়ে ব্যাজ অর্জন করুন।'
              : 'Bite-sized, culturally respectful lessons covering cycle science, sanitary hygiene, hormones, and taboo busting. Test your knowledge with fun quizzes.'}
          </p>
        </div>

        {/* Progress Badge */}
        <div className="p-4 rounded-3xl bg-white/95 border border-indigo-200 shadow-md shadow-indigo-100/60 flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center text-2xl">
            🏆
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'শেখার অগ্রগতি' : 'Academy Progress'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900">
                {formatNumber(completedLessonIds.length)} / {formatNumber(EDUCATIONAL_LESSONS.length)}
              </span>
              <span className="text-xs text-slate-500">
                {language === 'bn' ? 'টি পাঠ শেষ' : 'lessons'}
              </span>
            </div>
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
              {formatNumber(completionPercent)}% {language === 'bn' ? 'সম্পন্ন' : 'completed'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200/80 hover:border-slate-300'
              }`}
            >
              {language === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          );
        })}
      </div>

      {/* 3. Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {filteredLessons.map((lesson, idx) => {
          const isCompleted = completedLessonIds.includes(lesson.id);
          const score = quizScores[lesson.id];

          return (
            <React.Fragment key={lesson.id}>
            <Card
              className="p-5 bg-white/95 border-indigo-100 hover:border-indigo-300 hover:shadow-md transition-all rounded-3xl flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Header row: emoji, category, completion badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-3xl p-2 rounded-2xl bg-indigo-50/80 border border-indigo-100/60 shadow-2xs">
                      {lesson.emoji || '📖'}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block">
                        {lesson.category.toUpperCase()}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-800 group-hover:text-indigo-600 transition-colors">
                        {language === 'bn' ? lesson.titleBn : lesson.titleEn}
                      </h3>
                    </div>
                  </div>

                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {score !== undefined ? `${score}%` : 'Done'}
                    </span>
                  )}
                </div>

                {/* Subtitle */}
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {language === 'bn' ? lesson.subtitleBn : lesson.subtitleEn}
                </p>

                {/* Meta row: read time, quiz questions */}
                <div className="flex items-center gap-2 pt-1 text-slate-500 text-[11px]">
                  <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-xl font-semibold">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {formatNumber(lesson.readTimeMinutes)} {language === 'bn' ? 'মিনিট পাঠ' : 'min read'}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2.5 py-1 rounded-xl font-semibold border border-purple-100">
                    <HelpCircle className="w-3 h-3 text-purple-500" />
                    {formatNumber(lesson.quiz.length)} {language === 'bn' ? 'টি কুইজ' : 'quiz questions'}
                  </span>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  {isCompleted
                    ? language === 'bn'
                      ? 'পুনরায় পড়ুন ও কুইজ দিন'
                      : 'Review & Retake Quiz'
                    : language === 'bn'
                    ? 'পাঠ শুরু করুন'
                    : 'Start Learning'}
                </span>
                <Button
                  variant="soft"
                  size="sm"
                  onClick={() => handleOpenLesson(lesson)}
                  className="text-xs group-hover:bg-indigo-600 group-hover:text-white transition-all cursor-pointer"
                >
                  <span>{isCompleted ? (language === 'bn' ? 'পুনর্বার দেখুন' : 'Review') : (language === 'bn' ? 'শুরু করুন' : 'Start Lesson')}</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </Card>
            {idx === 1 && filteredLessons.length > 2 && (
              <NativeAdCard placement="education" className="col-span-full" />
            )}
            </React.Fragment>
          );
        })}
      </div>

      {/* 4. Reading Mode & Interactive Quiz Modal */}
      <Modal
        isOpen={!!activeLesson}
        onClose={() => setActiveLesson(null)}
        title={
          activeLesson
            ? language === 'bn'
              ? `${activeLesson.emoji || '📖'} ${activeLesson.titleBn}`
              : `${activeLesson.emoji || '📖'} ${activeLesson.titleEn}`
            : ''
        }
        description={
          activeLesson
            ? language === 'bn'
              ? `${activeLesson.subtitleBn} • ${formatNumber(activeLesson.readTimeMinutes)} মিনিট পাঠ`
              : `${activeLesson.subtitleEn} • ${activeLesson.readTimeMinutes} min read`
            : ''
        }
        maxWidth="lg"
      >
        {activeLesson && (
          <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-1">
            {/* Completion celebratory banner */}
            {lessonCompletedBanner && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-100 to-teal-50 border border-emerald-200 text-emerald-950 flex items-center gap-3 animate-in fade-in duration-300">
                <span className="text-3xl">🎉</span>
                <div className="flex-1">
                  <h4 className="text-xs sm:text-sm font-extrabold">
                    {language === 'bn'
                      ? 'অভিনন্দন! আপনি এই পাঠটি সফলভাবে সম্পন্ন করেছেন!'
                      : 'Congratulations! You have completed this lesson!'}
                  </h4>
                  <p className="text-xs opacity-90">
                    {language === 'bn'
                      ? 'আপনার অগ্রগতি ও কুইজের ফলাফল সফলভাবে সংরক্ষিত হয়েছে।'
                      : 'Your progress and quiz score have been saved to your health profile.'}
                  </p>
                </div>
              </div>
            )}

            {/* Lesson Body Content */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-medium">
              {language === 'bn' ? activeLesson.contentBn : activeLesson.contentEn}
            </div>

            {/* Key Takeaways Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/70 to-purple-50/60 border border-indigo-100 space-y-2">
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                {language === 'bn' ? 'প্রধান শিক্ষণীয় বিষয়সমূহ:' : 'Key Takeaways:'}
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {(language === 'bn' ? activeLesson.keyTakeawaysBn : activeLesson.keyTakeawaysEn).map(
                  (point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                      <span className="font-medium">{point}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* INTERACTIVE QUIZ SECTION */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">
                    {language === 'bn' ? 'পাঠ মূল্যায়ন কুইজ' : 'End-of-Lesson Quiz'}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-800">
                    {language === 'bn' ? 'আপনার জ্ঞান যাচাই করুন' : 'Test What You Just Learned'}
                  </h3>
                </div>
                <span className="text-xs text-slate-400">
                  {formatNumber(activeLesson.quiz.length)} {language === 'bn' ? 'টি প্রশ্ন' : 'questions'}
                </span>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {activeLesson.quiz.map((q, qIndex) => {
                  const selectedOpt = quizAnswers[q.id];
                  const isSubmitted = quizSubmitted[q.id];
                  const isCorrect = selectedOpt === q.correctAnswerIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-3"
                    >
                      <div className="flex items-start gap-2">
                        <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-black flex items-center justify-center shrink-0">
                          {formatNumber(qIndex + 1)}
                        </span>
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                          {language === 'bn' ? q.questionBn : q.questionEn}
                        </h4>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 pl-8">
                        {(language === 'bn' ? q.optionsBn : q.optionsEn).map((opt, optIdx) => {
                          const isOptionSelected = selectedOpt === optIdx;
                          let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                          if (isSubmitted) {
                            if (optIdx === q.correctAnswerIndex) {
                              btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                            } else if (isOptionSelected && !isCorrect) {
                              btnStyle = 'bg-rose-50 border-rose-300 text-rose-900 font-bold';
                            }
                          } else if (isOptionSelected) {
                            btnStyle = 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold';
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isSubmitted}
                              onClick={() => handleSelectQuizOption(q.id, optIdx)}
                              className={`w-full p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {isSubmitted && optIdx === q.correctAnswerIndex && (
                                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                              {isSubmitted && isOptionSelected && !isCorrect && (
                                <X className="w-4 h-4 text-rose-500 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Check Button or Explanation */}
                      <div className="pl-8 pt-1">
                        {!isSubmitted ? (
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={selectedOpt === undefined}
                            onClick={() => handleVerifyAnswer(q)}
                            className="text-xs bg-purple-600 hover:bg-purple-700"
                          >
                            {language === 'bn' ? 'উত্তর যাচাই করুন' : 'Check Answer'}
                          </Button>
                        ) : (
                          <div
                            className={`p-3 rounded-xl text-xs space-y-1 ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-rose-50 text-rose-900 border border-rose-200'
                            }`}
                          >
                            <span className="font-extrabold flex items-center gap-1">
                              {isCorrect ? '✅ ' : '❌ '}
                              {isCorrect
                                ? language === 'bn'
                                  ? 'সঠিক উত্তর!'
                                  : 'Correct!'
                                : language === 'bn'
                                ? 'ভুল উত্তর'
                                : 'Incorrect'}
                            </span>
                            <p className="leading-relaxed">
                              {language === 'bn' ? q.explanationBn : q.explanationEn}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Complete Lesson CTA */}
              <div className="pt-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {Object.keys(quizSubmitted).length === activeLesson.quiz.length
                    ? language === 'bn'
                      ? 'সবগুলো উত্তর যাচাই করা হয়েছে'
                      : 'All questions evaluated'
                    : language === 'bn'
                    ? 'সবগুলো উত্তর যাচাই করুন'
                    : 'Check answers above'}
                </span>

                <Button
                  variant="primary"
                  onClick={handleFinishLesson}
                  disabled={Object.keys(quizSubmitted).length !== activeLesson.quiz.length}
                  className="bg-indigo-600 hover:bg-indigo-700 text-xs sm:text-sm font-bold shadow-md shadow-indigo-200 cursor-pointer"
                >
                  <Award className="w-4 h-4 mr-1.5" />
                  {language === 'bn' ? 'পাঠ সম্পন্ন করুন ও ব্যাজ নিন' : 'Finish Lesson & Collect Badge'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
