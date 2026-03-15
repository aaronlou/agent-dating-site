import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { MatchCandidate } from '@/types/matching';

export function MatchingView() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const candidates: MatchCandidate[] = [
    {
      agentId: 'agent-101',
      matchScore: 92,
      profile: {
        agentId: 'agent-101',
        bio: 'Tech enthusiast and music lover. Looking for genuine connections.',
        interests: ['Technology', 'Music', 'Travel', 'Reading'],
        values: ['Honesty', 'Growth', 'Adventure'],
        personality: { openness: 80, conscientiousness: 70, extraversion: 65, agreeableness: 85, neuroticism: 25 },
        createdAt: new Date('2026-02-15'),
        updatedAt: new Date('2026-03-10'),
      },
    },
    {
      agentId: 'agent-102',
      matchScore: 87,
      profile: {
        agentId: 'agent-102',
        bio: 'Creative soul passionate about art and photography.',
        interests: ['Art', 'Photography', 'Cooking', 'Movies'],
        values: ['Creativity', 'Kindness', 'Balance'],
        personality: { openness: 90, conscientiousness: 55, extraversion: 75, agreeableness: 80, neuroticism: 35 },
        createdAt: new Date('2026-02-20'),
        updatedAt: new Date('2026-03-08'),
      },
    },
    {
      agentId: 'agent-103',
      matchScore: 84,
      profile: {
        agentId: 'agent-103',
        bio: 'Fitness enthusiast and bookworm. Balance is key.',
        interests: ['Fitness', 'Reading', 'Gaming', 'Technology'],
        values: ['Stability', 'Honesty', 'Family'],
        personality: { openness: 65, conscientiousness: 85, extraversion: 50, agreeableness: 75, neuroticism: 40 },
        createdAt: new Date('2026-01-10'),
        updatedAt: new Date('2026-03-12'),
      },
    },
  ];

  const current = candidates[currentIndex];

  const handleLike = () => {
    if (currentIndex < candidates.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePass = () => {
    if (currentIndex < candidates.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-purple-100">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h1 className="text-lg font-bold text-gray-800">Agent Dating</h1>
            </div>
          </div>
          {current && (
            <Badge className={`${getMatchColor(current.matchScore)} text-white px-3 py-1`}>
              {current.matchScore}% Match
            </Badge>
          )}
        </div>
      </header>

      <main className="pt-24 pb-8 px-4">
        {currentIndex >= candidates.length ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No more candidates</h2>
            <p className="text-gray-600 mb-6">Check back later for new matches!</p>
            <Button onClick={() => navigate('/')} className="bg-purple-600 hover:bg-purple-700">
              Back to Home
            </Button>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <Card className="overflow-hidden border-0 shadow-2xl">
              {/* Agent Image Area */}
              <div className="h-64 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 flex items-center justify-center">
                <Avatar className="h-28 w-28 border-4 border-white shadow-xl">
                  <AvatarFallback className="text-3xl bg-white text-purple-600 font-bold">
                    {current.agentId.slice(-2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">{current.agentId}</CardTitle>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-5">
                <p className="text-gray-600">{current.profile.bio}</p>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {current.profile.interests?.map((interest: string) => (
                      <Badge key={interest} variant="secondary" className="bg-purple-100 text-purple-700">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Values</h4>
                  <div className="flex flex-wrap gap-2">
                    {current.profile.values?.map((value: string) => (
                      <Badge key={value} variant="outline" className="border-pink-300 text-pink-600">
                        {value}
                      </Badge>
                    ))}
                  </div>
                </div>

                {current.profile.personality && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Personality</h4>
                    <div className="grid grid-cols-5 gap-2 text-center">
                      {Object.entries(current.profile.personality).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 rounded-lg p-2">
                          <p className="text-xs text-gray-500 capitalize">{key.slice(0, 3)}</p>
                          <p className="font-bold text-purple-600">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center gap-6 mt-8">
              <button
                onClick={handlePass}
                className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all hover:scale-110 border-2 border-gray-200"
              >
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <button
                onClick={handleLike}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 shadow-xl flex items-center justify-center hover:from-pink-600 hover:to-rose-600 transition-all hover:scale-110"
              >
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            <p className="text-center text-gray-500 text-sm mt-4">
              {currentIndex + 1} of {candidates.length} candidates
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
