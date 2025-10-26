import React, { useState, Component } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon, LockIcon, TrophyIcon, Share2Icon, BookOpenIcon, PlayCircleIcon, StarIcon, AwardIcon, ZapIcon, ChevronRightIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { QuizModule } from '../components/QuizModule';
export function Learn() {
  const navigate = useNavigate();
  const {
    completedQuizzes,
    totalEarned
  } = useWallet();
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);
  const modules = [{
    id: 'defi-basics',
    title: 'What is DeFi?',
    description: 'Learn the fundamentals of decentralized finance and how it works',
    reward: 2,
    difficulty: 'Beginner',
    duration: '5 min',
    icon: '🌍',
    color: 'from-teal-500 to-cyan-600',
    lessons: 3
  }, {
    id: 'usdc-intro',
    title: 'Understanding USDC',
    description: 'Discover stablecoins and why USDC is trusted worldwide',
    reward: 2,
    difficulty: 'Beginner',
    duration: '5 min',
    icon: '💵',
    color: 'from-green-500 to-emerald-600',
    lessons: 3
  }, {
    id: 'staking-basics',
    title: 'Staking Fundamentals',
    description: 'Master the art of earning passive income through staking',
    reward: 2,
    difficulty: 'Beginner',
    duration: '6 min',
    icon: '💎',
    color: 'from-purple-500 to-indigo-600',
    lessons: 4
  }, {
    id: 'wallet-security',
    title: 'Wallet Security',
    description: 'Essential tips to keep your crypto safe and secure',
    reward: 2,
    difficulty: 'Beginner',
    duration: '7 min',
    icon: '🔒',
    color: 'from-red-500 to-pink-600',
    lessons: 4
  }, {
    id: 'yield-farming',
    title: 'Yield Farming 101',
    description: 'Explore advanced strategies to maximize your crypto returns',
    reward: 3,
    difficulty: 'Intermediate',
    duration: '8 min',
    icon: '🌾',
    color: 'from-amber-500 to-orange-600',
    lessons: 5
  }, {
    id: 'arbitrum-deep',
    title: 'Arbitrum Deep Dive',
    description: 'Understand Layer 2 scaling and why Arbitrum is revolutionary',
    reward: 3,
    difficulty: 'Intermediate',
    duration: '10 min',
    icon: '⚡',
    color: 'from-blue-500 to-indigo-600',
    lessons: 5
  }, {
    id: 'trading-strategies',
    title: 'Trading Strategies',
    description: 'Learn proven techniques for successful crypto trading',
    reward: 3,
    difficulty: 'Intermediate',
    duration: '12 min',
    icon: '📈',
    color: 'from-cyan-500 to-blue-600',
    lessons: 6
  }, {
    id: 'nft-basics',
    title: 'NFTs Explained',
    description: 'Discover the world of digital ownership and NFTs',
    reward: 2,
    difficulty: 'Beginner',
    duration: '6 min',
    icon: '🎨',
    color: 'from-pink-500 to-rose-600',
    lessons: 4
  }, {
    id: 'defi-protocols',
    title: 'DeFi Protocols',
    description: 'Explore major DeFi protocols and their use cases',
    reward: 4,
    difficulty: 'Advanced',
    duration: '15 min',
    icon: '🏛️',
    color: 'from-violet-500 to-purple-600',
    lessons: 7
  }, {
    id: 'advanced-defi',
    title: 'Advanced DeFi Mastery',
    description: 'Master complex DeFi concepts and become an expert',
    reward: 5,
    difficulty: 'Advanced',
    duration: '20 min',
    icon: '🚀',
    color: 'from-fuchsia-500 to-pink-600',
    lessons: 8
  }];
  const isQuizUnlocked = (index: number) => {
    if (index === 0) return true;
    return completedQuizzes.includes(modules[index - 1].id);
  };
  const isQuizCompleted = (quizId: string) => {
    return completedQuizzes.includes(quizId);
  };
  const totalPotential = modules.reduce((sum, module) => sum + module.reward, 0);
  const completedCount = modules.filter(m => isQuizCompleted(m.id)).length;
  const progress = completedCount / modules.length * 100;
  const handleShare = () => {
    const text = `I've earned $${totalEarned} USDC on @AfriBridge by learning about crypto! 🎓💰 ${completedCount}/${modules.length} modules completed. Join me! #LearnAndEarn #DeFi #Arbitrum`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
  if (selectedQuiz) {
    return <QuizModule quizId={selectedQuiz} onClose={() => setSelectedQuiz(null)} />;
  }
  return <div className="w-full min-h-screen pb-20 bg-gradient-to-br from-gray-50 to-teal-50">
      {/* Header */}
      <div className="relative px-4 pt-8 pb-16 bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <BookOpenIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Learning Hub</h1>
                <p className="text-sm text-white/90">
                  Master crypto, earn rewards
                </p>
              </div>
            </div>
            <button onClick={handleShare} className="p-3 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors">
              <Share2Icon className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
      <div className="px-4 -mt-8 max-w-md mx-auto">
        {/* Stats Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center">
                <TrophyIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Earned</p>
                <p className="text-3xl font-bold text-gray-900">
                  ${totalEarned}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Potential</p>
              <p className="text-2xl font-bold text-teal-600">
                ${totalPotential - totalEarned}
              </p>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Progress
              </span>
              <span className="text-sm font-bold text-teal-600">
                {completedCount}/{modules.length} Modules
              </span>
            </div>
            <div className="relative w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 transition-all duration-700 ease-out" style={{
              width: `${progress}%`
            }}>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </div>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
            <div className="text-center">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {completedCount}
              </p>
              <p className="text-xs text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <ZapIcon className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {modules.length - completedCount}
              </p>
              <p className="text-xs text-gray-600">Remaining</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <StarIcon className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {Math.round(progress)}%
              </p>
              <p className="text-xs text-gray-600">Complete</p>
            </div>
          </div>
        </div>
        {/* Achievement Banner */}
        {completedCount >= 5 && completedCount < 10 && <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 mb-6 shadow-lg">
            <div className="flex items-center gap-3">
              <AwardIcon className="w-8 h-8 text-white" />
              <div>
                <p className="text-white font-bold">Halfway There! 🎉</p>
                <p className="text-sm text-white/90">
                  Complete 5 more modules to become a DeFi Master
                </p>
              </div>
            </div>
          </div>}
        {completedCount === 10 && <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-4 mb-6 shadow-lg">
            <div className="flex items-center gap-3">
              <TrophyIcon className="w-8 h-8 text-white" />
              <div>
                <p className="text-white font-bold">DeFi Master! 🏆</p>
                <p className="text-sm text-white/90">
                  You've completed all modules and earned ${totalPotential}{' '}
                  USDC!
                </p>
              </div>
            </div>
          </div>}
        {/* Modules List */}
        <div className="space-y-4">
          {modules.map((module, index) => {
          const isCompleted = isQuizCompleted(module.id);
          const isLocked = !isQuizUnlocked(index);
          return <div key={module.id} className={`bg-white rounded-2xl shadow-lg border-2 overflow-hidden transition-all duration-300 ${isCompleted ? 'border-green-200' : isLocked ? 'border-gray-200 opacity-60' : 'border-teal-200 hover:shadow-xl hover:scale-[1.02]'}`}>
                {/* Module Header with Gradient */}
                <div className={`bg-gradient-to-r ${module.color} p-4`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{module.icon}</div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {module.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-white/90 bg-white/20 px-2 py-0.5 rounded-full">
                            {module.difficulty}
                          </span>
                          <span className="text-xs text-white/90 bg-white/20 px-2 py-0.5 rounded-full">
                            {module.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                    {isCompleted && <CheckCircleIcon className="w-8 h-8 text-white" />}
                    {isLocked && <LockIcon className="w-8 h-8 text-white/60" />}
                  </div>
                </div>
                {/* Module Content */}
                <div className="p-5">
                  <p className="text-sm text-gray-600 mb-4">
                    {module.description}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <BookOpenIcon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">
                          {module.lessons} lessons
                        </span>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-100 px-3 py-1 rounded-full">
                        <StarIcon className="w-4 h-4 text-amber-600" />
                        <span className="text-sm font-bold text-amber-600">
                          +${module.reward} USDC
                        </span>
                      </div>
                    </div>
                  </div>
                  {isCompleted ? <div className="space-y-2">
                      <button disabled className="w-full bg-green-100 text-green-700 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2">
                        <CheckCircleIcon className="w-5 h-5" />
                        Completed • ${module.reward} Earned
                      </button>
                      <button onClick={handleShare} className="w-full bg-teal-50 hover:bg-teal-100 text-teal-600 font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                        <Share2Icon className="w-4 h-4" />
                        Share Achievement
                      </button>
                    </div> : isLocked ? <button disabled className="w-full bg-gray-100 text-gray-500 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
                      <LockIcon className="w-5 h-5" />
                      Complete Previous Module First
                    </button> : <button onClick={() => setSelectedQuiz(module.id)} className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-150 active:scale-95 flex items-center justify-center gap-2 shadow-lg">
                      <PlayCircleIcon className="w-5 h-5" />
                      Start Learning
                      <ChevronRightIcon className="w-5 h-5" />
                    </button>}
                </div>
              </div>;
        })}
        </div>
        {/* Bottom CTA */}
        <div className="mt-8 p-6 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
              <BookOpenIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Keep Learning!
              </h3>
              <p className="text-sm text-white/90 mb-3">
                New modules added regularly. Complete all to unlock exclusive
                rewards and become a certified DeFi expert.
              </p>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <ZapIcon className="w-4 h-4" />
                <span>Earn up to ${totalPotential} USDC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}