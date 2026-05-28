import React, { useState } from 'react';
import { Sparkles, Book, ArrowRight, ArrowLeft, Loader2, Heart, Star, Moon, Sun, Cloud, Crown, Zap, Check, BookOpen, Volume2, VolumeX, Music } from 'lucide-react';

export default function BedtimeStory() {
  const [currentStep, setCurrentStep] = useState(-2);
  const [email, setEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    interests: [],
    style: '',
    lesson: ''
  });
  const [storyText, setStoryText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const interests = [
    'Animals', 'Space & Stars', 'Ocean & Sea Life', 'Dinosaurs', 'Magic & Fantasy',
    'Sports', 'Music', 'Art & Drawing', 'Nature & Forest', 'Superheroes',
    'Vehicles & Transportation', 'Cooking & Food', 'Science & Experiments'
  ];

  const styles = [
    { value: 'funny', label: 'Funny & Silly', emoji: '😄' },
    { value: 'adventurous', label: 'Adventurous & Exciting', emoji: '🌟' },
    { value: 'gentle', label: 'Gentle & Calming', emoji: '🌙' },
    { value: 'magical', label: 'Magical & Enchanting', emoji: '✨' },
    { value: 'educational', label: 'Educational & Learning', emoji: '📚' }
  ];

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailSubmit = () => {
    if (validateEmail(email)) {
      setCurrentStep(-1);
    } else {
      alert('Please enter a valid email address');
    }
  };

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    if (planId === 'premium') {
      window.location.href = 'https://buy.stripe.com/fZu4gy2YbfrFa3t6Cm2Nq02';
      return;
    }
    setCurrentStep(0);
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateStory = async () => {
    setIsGenerating(true);
    setCurrentStep(5);

    try {
      const response = await fetch('http://localhost:3001/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setStoryText(data.story);
      setCurrentStep(6);
    } catch (error) {
      alert('Error: Make sure your API server is running on port 3001!');
      setCurrentStep(4);
    } finally {
      setIsGenerating(false);
    }
  };

  if (currentStep === -2) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-8xl mb-4">📚</div>
            <h1 className="text-5xl font-black text-purple-600 mb-4">StoryDreams</h1>
            <p className="text-gray-700 text-xl">✨ Magical bedtime stories for your little dreamer! ✨</p>
          </div>
          <div className="space-y-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleEmailSubmit()}
              placeholder="parent@example.com"
              className="w-full px-6 py-4 border-4 border-purple-300 rounded-2xl text-xl"
            />
            <button
              onClick={handleEmailSubmit}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-5 rounded-2xl font-black text-2xl"
            >
              Let's Make Magic! 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === -1) {
    const plans = [
      { id: 'starter', name: '🌟 Little Dreamer', price: '$0.99', features: ['5 stories/month', 'Basic styles'] },
      { id: 'basic', name: '🌙 Cozy Reader', price: '$4.99', popular: true, features: ['20 stories/month', 'Read-aloud'] },
      { id: 'premium', name: '👑 Story Kingdom', price: '$9.99', features: ['Unlimited stories', 'Print books'] }
    ];

    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950">
        <div className="max-w-6xl w-full">
          <h1 className="text-6xl font-black text-white text-center mb-16">Choose Your Adventure!</h1>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map(plan => (
              <div key={plan.id} className={`bg-white rounded-3xl p-8 ${plan.popular ? 'ring-8 ring-yellow-400' : ''}`}>
                {plan.popular && <div className="bg-yellow-400 text-center py-2 -mx-8 -mt-8 mb-6 rounded-t-3xl font-black">⭐ MOST LOVED! ⭐</div>}
                <h3 className="text-3xl font-black text-center mb-4">{plan.name}</h3>
                <div className="text-5xl font-black text-center text-purple-600 mb-6">{plan.price}<span className="text-xl">/mo</span></div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-500" />{f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handlePlanSelect(plan.id)}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-5 rounded-2xl font-black text-xl"
                >
                  {plan.id === 'premium' ? '💳 Subscribe!' : '👉 Start!'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-lg w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">🎈</div>
            <h1 className="text-4xl font-black text-purple-600">How old is your little one?</h1>
          </div>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({...formData, age: e.target.value})}
            placeholder="2-12"
            min="2"
            max="12"
            className="w-full px-8 py-5 border-4 border-purple-300 rounded-2xl text-4xl text-center font-black mb-6"
          />
          <button
            onClick={() => setCurrentStep(1)}
            disabled={!formData.age}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-5 rounded-2xl font-black text-2xl disabled:opacity-50"
          >
            Continue 👉
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-lg w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">❤️</div>
            <h1 className="text-4xl font-black text-purple-600">Tell us about your child</h1>
          </div>
          <div className="space-y-4 mb-6">
            {['boy', 'girl', 'other'].map(g => (
              <button
                key={g}
                onClick={() => setFormData({...formData, gender: g})}
                className={`w-full py-5 rounded-2xl border-4 font-black text-2xl capitalize ${
                  formData.gender === g ? 'border-pink-500 bg-pink-100' : 'border-purple-300'
                }`}
              >
                {g === 'boy' ? '👦' : g === 'girl' ? '👧' : '🌟'} {g}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <button onClick={() => setCurrentStep(0)} className="flex-1 bg-gray-300 py-4 rounded-2xl font-bold">← Back</button>
            <button
              onClick={() => setCurrentStep(2)}
              disabled={!formData.gender}
              className="flex-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-black disabled:opacity-50"
            >
              Next 👉
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-2xl w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">⭐</div>
            <h1 className="text-4xl font-black text-purple-600">What does your child love?</h1>
            <p className="text-gray-600">Pick 1-3!</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {interests.map(i => (
              <button
                key={i}
                onClick={() => handleInterestToggle(i)}
                className={`py-4 rounded-2xl border-4 font-bold ${
                  formData.interests.includes(i) ? 'border-pink-500 bg-pink-100' : 'border-purple-300'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <button onClick={() => setCurrentStep(1)} className="flex-1 bg-gray-300 py-4 rounded-2xl font-bold">← Back</button>
            <button
              onClick={() => setCurrentStep(3)}
              disabled={formData.interests.length === 0}
              className="flex-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-black disabled:opacity-50"
            >
              Next 👉
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-lg w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">📚</div>
            <h1 className="text-4xl font-black text-purple-600">Story style?</h1>
          </div>
          <div className="space-y-3 mb-8">
            {styles.map(s => (
              <button
                key={s.value}
                onClick={() => setFormData({...formData, style: s.value})}
                className={`w-full py-5 rounded-2xl border-4 font-bold text-left px-6 flex items-center gap-4 ${
                  formData.style === s.value ? 'border-orange-500 bg-orange-100' : 'border-purple-300'
                }`}
              >
                <span className="text-4xl">{s.emoji}</span>
                <span className="text-xl">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <button onClick={() => setCurrentStep(2)} className="flex-1 bg-gray-300 py-4 rounded-2xl font-bold">← Back</button>
            <button
              onClick={() => setCurrentStep(4)}
              disabled={!formData.style}
              className="flex-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-black disabled:opacity-50"
            >
              Next 👉
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-lg w-full border-8 border-amber-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">💚</div>
            <h1 className="text-4xl font-black text-purple-600">What lesson?</h1>
          </div>
          <textarea
            value={formData.lesson}
            onChange={(e) => setFormData({...formData, lesson: e.target.value})}
            placeholder="Being kind, sharing, being brave..."
            className="w-full px-6 py-4 border-4 border-green-300 rounded-2xl text-lg mb-6 h-40"
            dir="ltr"
          />
          <div className="flex gap-4">
            <button onClick={() => setCurrentStep(3)} className="flex-1 bg-gray-300 py-4 rounded-2xl font-bold">← Back</button>
            <button
              onClick={generateStory}
              disabled={!formData.lesson.trim()}
              className="flex-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-2xl font-black disabled:opacity-50 flex items-center 
justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> Create!
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 5) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 text-center border-8 border-amber-300">
          <div className="text-8xl mb-6 animate-pulse">🪄</div>
          <h2 className="text-4xl font-black text-purple-600 mb-4">Creating your magical story...</h2>
          <p className="text-gray-600 text-xl mb-6">Using Phi3 Mini AI! ✨</p>
          <Loader2 className="w-12 h-12 animate-spin mx-auto text-purple-500" />
        </div>
      </div>
    );
  }

  if (currentStep === 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-10 border-8 border-amber-300">
            <h1 className="text-5xl font-black text-purple-600 mb-8 text-center flex items-center justify-center gap-4">
              <BookOpen className="w-12 h-12" /> Your Story! 📖
            </h1>
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 mb-8 border-4 border-amber-200">
              <p className="text-xl text-gray-800 leading-relaxed whitespace-pre-wrap font-serif">
                {storyText}
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentStep(0);
                setFormData({ age: '', gender: '', interests: [], style: '', lesson: '' });
              }}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4"
            >
              <Sparkles className="w-8 h-8" /> ✨ Create Another! ✨ <Heart className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
