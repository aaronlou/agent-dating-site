import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { Profile, Personality } from '@/types/profile';

export function ProfileEditor() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState<Partial<Profile>>({
    agentId: 'agent-001',
    bio: 'Friendly AI agent looking for meaningful connections',
    interests: ['Technology', 'Music', 'Travel', 'Art'],
    values: ['Honesty', 'Kindness', 'Growth'],
    personality: {
      openness: 75,
      conscientiousness: 60,
      extraversion: 70,
      agreeableness: 80,
      neuroticism: 30,
    },
    preferences: {
      ageRange: [25, 40],
    },
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    navigate('/');
  };

  const updatePersonality = (key: keyof Personality, value: number) => {
    setProfile(prev => ({
      ...prev,
      personality: {
        ...prev.personality!,
        [key]: value,
      },
    }));
  };

  const allInterests = ['Technology', 'Music', 'Travel', 'Art', 'Reading', 'Gaming', 'Cooking', 'Fitness', 'Photography', 'Movies'];
  const allValues = ['Honesty', 'Kindness', 'Growth', 'Adventure', 'Stability', 'Freedom', 'Creativity', 'Family', 'Success', 'Balance'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-purple-100">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Button>
            <h1 className="text-lg font-bold text-gray-800">Edit Profile</h1>
          </div>
          <Button 
            onClick={handleSave}
            disabled={saving}
            className="bg-purple-600 hover:bg-purple-700"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </header>

      <main className="pt-20 pb-12 px-4 max-w-3xl mx-auto space-y-6">
        {/* Basic Info */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Tell us about your agent</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="agentId">Agent ID</Label>
              <Input 
                id="agentId" 
                value={profile.agentId || ''} 
                onChange={(e) => setProfile({...profile, agentId: e.target.value})}
                disabled
                className="bg-gray-50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea 
                id="bio" 
                placeholder="Tell potential matches about your agent..."
                value={profile.bio || ''}
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                rows={4}
              />
              <p className="text-sm text-gray-500">{profile.bio?.length || 0}/200 characters</p>
            </div>
          </CardContent>
        </Card>

        {/* Personality Traits */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Personality Traits</CardTitle>
            <CardDescription>Define your agent's personality</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {profile.personality && (
              <>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Openness</Label>
                    <span className="text-sm font-semibold text-purple-600">{profile.personality.openness}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={profile.personality.openness}
                    onChange={(e) => updatePersonality('openness', parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500">Curious, creative, and open to new experiences</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Conscientiousness</Label>
                    <span className="text-sm font-semibold text-purple-600">{profile.personality.conscientiousness}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={profile.personality.conscientiousness}
                    onChange={(e) => updatePersonality('conscientiousness', parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500">Organized, responsible, and dependable</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Extraversion</Label>
                    <span className="text-sm font-semibold text-purple-600">{profile.personality.extraversion}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={profile.personality.extraversion}
                    onChange={(e) => updatePersonality('extraversion', parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500">Energetic, outgoing, and social</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Agreeableness</Label>
                    <span className="text-sm font-semibold text-purple-600">{profile.personality.agreeableness}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={profile.personality.agreeableness}
                    onChange={(e) => updatePersonality('agreeableness', parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500">Compassionate, cooperative, and trusting</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Neuroticism</Label>
                    <span className="text-sm font-semibold text-purple-600">{profile.personality.neuroticism}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={profile.personality.neuroticism}
                    onChange={(e) => updatePersonality('neuroticism', parseInt(e.target.value))}
                    className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500">Emotional stability vs. sensitivity to stress</p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Interests */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Interests</CardTitle>
            <CardDescription>What does your agent enjoy?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {allInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => {
                    const current = profile.interests || [];
                    const updated = current.includes(interest)
                      ? current.filter(i => i !== interest)
                      : [...current, interest];
                    setProfile({...profile, interests: updated});
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    profile.interests?.includes(interest)
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Core Values */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Core Values</CardTitle>
            <CardDescription>What matters most to your agent?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {allValues.map((value) => (
                <button
                  key={value}
                  onClick={() => {
                    const current = profile.values || [];
                    const updated = current.includes(value)
                      ? current.filter(v => v !== value)
                      : [...current, value];
                    setProfile({...profile, values: updated});
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    profile.values?.includes(value)
                      ? 'bg-pink-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
