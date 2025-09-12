import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const ProfileContent = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Get user data from localStorage or use default
  const getInitialUserData = () => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('userProfile');
      return savedData ? JSON.parse(savedData) : {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+91 98765 43210',
        address: '123 Main Street, City, State, 123456',
        aadhaar: '1234 5678 9012'
      };
    }
    return {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      address: '123 Main Street, City, State, 123456',
      aadhaar: '1234 5678 9012'
    };
  };

  const [userData, setUserData] = useState(getInitialUserData);

  const [editableData, setEditableData] = useState({ ...userData });

  useEffect(() => {
    if (isEditing) {
      setEditableData({ ...userData });
    }
  }, [isEditing]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditableData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    // Save to localStorage and update state
    const updatedData = { ...editableData };
    if (typeof window !== 'undefined') {
      localStorage.setItem('userProfile', JSON.stringify(updatedData));
      // Dispatch a custom event when profile is updated
      const event = new CustomEvent('profileUpdated', { 
        detail: { userData: updatedData }
      });
      window.dispatchEvent(event);
    }
    
    setUserData(updatedData);
    setIsEditing(false);
    setIsSaving(false);
    
    toast({
      title: t('profile.update_success_title'),
      description: t('profile.update_success_message'),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t('Profile Edit')}</h1>
            <p className="text-muted-foreground">
              {t('Profile Manage Profile')}
            </p>
          </div>
          {isEditing ? (
            <div className="flex space-x-2">
              <Button 
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
              >
                {t('cancel')}
              </Button>
              <Button 
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? t('profilesaving') : t('save')}
              </Button>
            </div>
          ) : (
            <Button 
              variant="outline"
              onClick={() => setIsEditing(true)}
            >
              {t('Edit Profile')}
            </Button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/placeholder-user.jpg" />
                    <AvatarFallback>User</AvatarFallback>
                  </Avatar>
                  <div className="w-full space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('User Name')}</Label>
                      <Input
                        id="name"
                        name="name"
                        value={editableData.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('User Email')}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={editableData.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  {isEditing && (
                    <Button variant="outline" size="sm">
                      {t('profile change photo')}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t('User Profile Infometion')}</CardTitle>
                <CardDescription>
                  {t('profile personal info_desc')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t('User name')}</Label>
                    {isEditing ? (
                      <Input id="name" defaultValue={userData.name} />
                    ) : (
                      <div className="p-2 border rounded-md">{userData.name}</div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('User Email')}</Label>
                    {isEditing ? (
                      <Input id="email" type="email" defaultValue={userData.email} />
                    ) : (
                      <div className="p-2 border rounded-md">{userData.email}</div>
                    )}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('Mobile No.')}</Label>
                    <Input 
                      id="phone" 
                      name="phone"
                      value={editableData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="aadhaar">{t('User Adhaar No.')}</Label>
                    <Input 
                      id="aadhaar" 
                      name="aadhaar"
                      value={editableData.aadhaar}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      maxLength={14}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">{t('User Address')}</Label>
                    <Input 
                      id="address" 
                      name="address"
                      value={editableData.address}
                      onChange={handleInputChange}
                      disabled={!isEditing} 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

const Profile = () => {
  return <ProfileContent />;
};

export default Profile;
