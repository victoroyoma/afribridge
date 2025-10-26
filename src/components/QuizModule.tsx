import React, { useState } from 'react';
import { XIcon, CheckCircleIcon, XCircleIcon, TrophyIcon, ChevronRightIcon, BookOpenIcon, StarIcon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
interface QuizModuleProps {
  quizId: string;
  onClose: () => void;
}
interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
const quizData: Record<string, {
  title: string;
  reward: number;
  questions: Question[];
}> = {
  'defi-basics': {
    title: 'What is DeFi?',
    reward: 2,
    questions: [{
      id: '1',
      question: 'What does DeFi stand for?',
      options: ['Digital Finance', 'Decentralized Finance', 'Distributed Finance', 'Direct Finance'],
      correctAnswer: 1,
      explanation: 'DeFi stands for Decentralized Finance, which refers to financial services built on blockchain technology without traditional intermediaries.'
    }, {
      id: '2',
      question: 'What is the main advantage of DeFi over traditional finance?',
      options: ['Faster transactions', 'No intermediaries needed', 'Lower fees', 'All of the above'],
      correctAnswer: 3,
      explanation: 'DeFi offers faster transactions, eliminates intermediaries, and typically has lower fees compared to traditional finance.'
    }, {
      id: '3',
      question: 'Which blockchain is commonly used for DeFi applications?',
      options: ['Bitcoin', 'Ethereum', 'Ripple', 'Litecoin'],
      correctAnswer: 1,
      explanation: 'Ethereum is the most popular blockchain for DeFi applications due to its smart contract capabilities.'
    }]
  },
  'usdc-intro': {
    title: 'Understanding USDC',
    reward: 2,
    questions: [{
      id: '1',
      question: 'What type of cryptocurrency is USDC?',
      options: ['Volatile token', 'Stablecoin', 'Governance token', 'Utility token'],
      correctAnswer: 1,
      explanation: 'USDC is a stablecoin pegged to the US Dollar at a 1:1 ratio.'
    }, {
      id: '2',
      question: 'What is USDC backed by?',
      options: ['Gold', 'Bitcoin', 'US Dollar reserves', 'Nothing'],
      correctAnswer: 2,
      explanation: 'USDC is backed by US Dollar reserves held in regulated financial institutions.'
    }, {
      id: '3',
      question: 'Why is USDC useful in Africa?',
      options: ['Protection from local currency inflation', 'Easy cross-border payments', 'Access to global DeFi', 'All of the above'],
      correctAnswer: 3,
      explanation: 'USDC provides protection from inflation, enables easy cross-border payments, and gives access to global DeFi opportunities.'
    }]
  },
  'staking-basics': {
    title: 'Staking Fundamentals',
    reward: 2,
    questions: [{
      id: '1',
      question: 'What is staking in crypto?',
      options: ['Buying and holding crypto', 'Locking crypto to earn rewards', 'Trading crypto for profit', 'Mining new coins'],
      correctAnswer: 1,
      explanation: 'Staking involves locking your cryptocurrency to support network operations and earn rewards.'
    }, {
      id: '2',
      question: 'What is APY in staking?',
      options: ['Annual Payment Yield', 'Average Price Yearly', 'Annual Percentage Yield', 'Asset Price Yield'],
      correctAnswer: 2,
      explanation: 'APY stands for Annual Percentage Yield, showing the yearly return on staked assets including compound interest.'
    }, {
      id: '3',
      question: 'Can you lose money when staking?',
      options: ['No, never', 'Yes, if the token price drops', 'Only if you unstake early', 'Only during market crashes'],
      correctAnswer: 1,
      explanation: 'While you earn rewards, you can lose money if the underlying token price decreases significantly.'
    }, {
      id: '4',
      question: 'What is a typical staking reward range?',
      options: ['0.1-1% APY', '1-5% APY', '5-20% APY', '50-100% APY'],
      correctAnswer: 2,
      explanation: 'Most legitimate staking opportunities offer between 5-20% APY.'
    }]
  },
  'wallet-security': {
    title: 'Wallet Security',
    reward: 2,
    questions: [{
      id: '1',
      question: 'What is a seed phrase?',
      options: ['Your wallet password', 'A recovery phrase for your wallet', 'Your wallet address', 'A type of cryptocurrency'],
      correctAnswer: 1,
      explanation: 'A seed phrase is a series of words that can recover your entire wallet if you lose access.'
    }, {
      id: '2',
      question: 'Should you share your seed phrase?',
      options: ['Yes, with customer support', 'Yes, with trusted friends', 'No, never with anyone', 'Only when asked by the app'],
      correctAnswer: 2,
      explanation: 'Never share your seed phrase with anyone. No legitimate service will ever ask for it.'
    }, {
      id: '3',
      question: 'What is a hardware wallet?',
      options: ['A physical device to store crypto', 'A type of mining equipment', 'A cryptocurrency exchange', 'A mobile app'],
      correctAnswer: 0,
      explanation: 'A hardware wallet is a physical device that stores your private keys offline for maximum security.'
    }, {
      id: '4',
      question: 'What is two-factor authentication (2FA)?',
      options: ['Using two passwords', 'An extra security layer requiring a second verification', 'Having two wallets', 'Trading on two exchanges'],
      correctAnswer: 1,
      explanation: '2FA adds an extra layer of security by requiring a second form of verification beyond your password.'
    }]
  },
  'yield-farming': {
    title: 'Yield Farming 101',
    reward: 3,
    questions: [{
      id: '1',
      question: 'What is yield farming?',
      options: ['Growing crops on a farm', 'Earning rewards by providing liquidity', 'Mining cryptocurrency', 'Buying low and selling high'],
      correctAnswer: 1,
      explanation: 'Yield farming involves providing liquidity to DeFi protocols to earn rewards and fees.'
    }, {
      id: '2',
      question: 'What is impermanent loss?',
      options: ['Losing your password', 'Loss from price changes in liquidity pools', 'Transaction fees', 'Exchange rate differences'],
      correctAnswer: 1,
      explanation: 'Impermanent loss occurs when the price ratio of tokens in a liquidity pool changes.'
    }, {
      id: '3',
      question: 'What is a liquidity pool?',
      options: ['A swimming pool for crypto miners', 'A collection of funds locked in a smart contract', 'A type of wallet', 'A cryptocurrency exchange'],
      correctAnswer: 1,
      explanation: 'A liquidity pool is a collection of funds locked in a smart contract used for decentralized trading.'
    }, {
      id: '4',
      question: 'What does TVL stand for in DeFi?',
      options: ['Total Value Locked', 'Trading Volume Level', 'Token Value Limit', 'Transaction Validation Layer'],
      correctAnswer: 0,
      explanation: 'TVL (Total Value Locked) measures the total value of assets in a DeFi protocol.'
    }, {
      id: '5',
      question: 'What is the main risk of yield farming?',
      options: ['High returns', 'Smart contract vulnerabilities', 'Too much profit', 'Low fees'],
      correctAnswer: 1,
      explanation: 'Smart contract vulnerabilities pose the biggest risk as they can lead to loss of funds.'
    }]
  }
};
export function QuizModule({
  quizId,
  onClose
}: QuizModuleProps) {
  const {
    completeQuiz
  } = useWallet();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const quiz = quizData[quizId] || quizData['defi-basics'];
  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progress = (currentQuestion + 1) / totalQuestions * 100;
  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === question.correctAnswer) {
      setCorrectAnswers(correctAnswers + 1);
    }
  };
  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsComplete(true);
      if (correctAnswers >= totalQuestions * 0.7) {
        completeQuiz(quizId, quiz.reward);
      }
    }
  };
  const isPassed = correctAnswers >= totalQuestions * 0.7;
  if (isComplete) {
    return <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${isPassed ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-red-500 to-pink-600'}`}>
            {isPassed ? <TrophyIcon className="w-12 h-12 text-white" /> : <XCircleIcon className="w-12 h-12 text-white" />}
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {isPassed ? 'Congratulations! 🎉' : 'Keep Trying! 💪'}
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            You got {correctAnswers} out of {totalQuestions} questions correct
          </p>
          {isPassed ? <>
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <StarIcon className="w-6 h-6 text-white" />
                  <p className="text-2xl font-bold text-white">
                    +${quiz.reward} USDC
                  </p>
                </div>
                <p className="text-sm text-white/90">
                  Reward claimed successfully!
                </p>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                Great job! Keep learning to unlock more rewards.
              </p>
            </> : <p className="text-sm text-gray-600 mb-6">
              You need at least 70% to pass. Review the material and try again!
            </p>}
          <button onClick={onClose} className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-150 active:scale-95">
            {isPassed ? 'Continue Learning' : 'Back to Modules'}
          </button>
        </div>
      </div>;
  }
  return <div className="fixed inset-0 bg-gradient-to-br from-gray-50 to-teal-50 z-50 overflow-y-auto">
      <div className="min-h-screen pb-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-4 pt-8 pb-6 sticky top-0 z-10">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <BookOpenIcon className="w-6 h-6 text-white" />
                <h2 className="text-xl font-bold text-white">{quiz.title}</h2>
              </div>
              <button onClick={onClose} className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
                <XIcon className="w-5 h-5 text-white" />
              </button>
            </div>
            {/* Progress */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-white/90">
                  Question {currentQuestion + 1} of {totalQuestions}
                </span>
                <span className="text-sm font-semibold text-white">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full transition-all duration-300" style={{
                width: `${progress}%`
              }} />
              </div>
            </div>
          </div>
        </div>
        {/* Question */}
        <div className="px-4 pt-6 max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {question.question}
            </h3>
            <div className="space-y-3">
              {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showResult = showExplanation;
              return <button key={index} onClick={() => handleAnswerSelect(index)} disabled={showExplanation} className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${showResult && isCorrect ? 'bg-green-100 border-2 border-green-500' : showResult && isSelected && !isCorrect ? 'bg-red-100 border-2 border-red-500' : isSelected ? 'bg-teal-50 border-2 border-teal-500' : 'bg-gray-50 border-2 border-gray-200 hover:border-teal-300'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900">
                        {option}
                      </span>
                      {showResult && isCorrect && <CheckCircleIcon className="w-5 h-5 text-green-600" />}
                      {showResult && isSelected && !isCorrect && <XCircleIcon className="w-5 h-5 text-red-600" />}
                    </div>
                  </button>;
            })}
            </div>
          </div>
          {/* Explanation */}
          {showExplanation && <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-6 animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">i</span>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-2">Explanation</h4>
                  <p className="text-sm text-blue-800">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>}
          {/* Navigation */}
          {showExplanation && <button onClick={handleNext} className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-150 active:scale-95 flex items-center justify-center gap-2 shadow-lg">
              {currentQuestion < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
              <ChevronRightIcon className="w-5 h-5" />
            </button>}
          {/* Reward Info */}
          <div className="mt-6 p-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl">
            <div className="flex items-center justify-center gap-2 text-white">
              <StarIcon className="w-5 h-5" />
              <span className="font-bold">
                Complete to earn ${quiz.reward} USDC
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}