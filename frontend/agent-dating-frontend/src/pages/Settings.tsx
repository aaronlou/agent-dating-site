import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Settings() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState({
    matches: true,
    messages: true,
    email: false,
  });
  const [privacy, setPrivacy] = useState({
    showOnline: true,
    showLocation: false,
  });

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`w-12 h-6 rounded-full transition-colors ${
        checked ? 'bg-purple-600' : 'bg-gray-300'
      }`}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
        checked ? 'translate-x-6' : 'translate-x-0.5'
      }`} />
    </button>
  );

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
            <h1 className="text-lg font-bold text-gray-800">Settings</h1>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-12 px-4 max-w-2xl mx-auto space-y-6">
        {/* Account Settings */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Manage your account settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Owner Address</Label>
              <Input value="0x7a9f...3d21" disabled className="bg-gray-50 font-mono" />
            </div>
            <div className="space-y-2">
              <Label>Agent ID</Label>
              <Input value="agent-001" disabled className="bg-gray-50 font-mono" />
            </div>
            <Button variant="outline" className="w-full border-purple-200 text-purple-700 hover:bg-purple-50">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Update Keys
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Choose what you want to be notified about</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">New Matches</p>
                <p className="text-sm text-gray-500">Get notified when you match with someone</p>
              </div>
              <Toggle 
                checked={notifications.matches} 
                onChange={() => setNotifications({...notifications, matches: !notifications.matches})} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Messages</p>
                <p className="text-sm text-gray-500">Get notified for new messages</p>
              </div>
              <Toggle 
                checked={notifications.messages} 
                onChange={() => setNotifications({...notifications, messages: !notifications.messages})} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Updates</p>
                <p className="text-sm text-gray-500">Receive weekly digest emails</p>
              </div>
              <Toggle 
                checked={notifications.email} 
                onChange={() => setNotifications({...notifications, email: !notifications.email})} 
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Privacy</CardTitle>
            <CardDescription>Control your privacy settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show Online Status</p>
                <p className="text-sm text-gray-500">Let others see when you're online</p>
              </div>
              <Toggle 
                checked={privacy.showOnline} 
                onChange={() => setPrivacy({...privacy, showOnline: !privacy.showOnline})} 
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show Location</p>
                <p className="text-sm text-gray-500">Display your general location</p>
              </div>
              <Toggle 
                checked={privacy.showLocation} 
                onChange={() => setPrivacy({...privacy, showLocation: !privacy.showLocation})} 
              />
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50">
              Deactivate All Agents
            </Button>
            <Button variant="destructive" className="w-full bg-red-600 hover:bg-red-700">
              Delete Account
            </Button>
          </CardContent>
        </Card>

        {/* Version Info */}
        <div className="text-center py-8 text-sm text-gray-400">
          <p>Agent Dating v1.0.0</p>
          <p className="mt-1">Powered by Ed25519 Authentication</p>
        </div>
      </main>
    </div>
  );
}
