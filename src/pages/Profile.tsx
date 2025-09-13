import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Camera, Upload } from 'lucide-react';

interface UserData {
  name: string;
  email: string;
  phone: string;
  address: string;
  aadhaar: string;
  profileImage?: string;
  [key: string]: string | undefined; // Index signature for dynamic property access
}

const Profile = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Get user data from localStorage or use default
  const getInitialUserData = (): UserData => {
    if (typeof window !== 'undefined') {
      try {
        const savedData = localStorage.getItem('userProfile');
        if (savedData) {
          return JSON.parse(savedData);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    // Default user data
    return {
      name: t('user.name'),
      email: 'user@example.com',
      phone: '+91 98765 43210',
      address: '123 Main Street, City, State, 123456',
      aadhaar: '1234 5678 9012',
      profileImage: ''
    };
  };

  const [userData, setUserData] = useState<UserData>(() => getInitialUserData());
  const [editableData, setEditableData] = useState<UserData>({ ...getInitialUserData() });

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isEditing) {
      setEditableData({ ...userData });
    }
  }, [isEditing, userData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditableData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please select an image smaller than 5MB',
          variant: 'destructive',
        });
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: 'Please select a valid image file',
          variant: 'destructive',
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setEditableData(prev => ({
          ...prev,
          profileImage: imageData
        }));
        
        toast({
          title: 'Image uploaded',
          description: 'Profile image has been updated. Don\'t forget to save your changes.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setEditableData(prev => ({
      ...prev,
      profileImage: ''
    }));
    
    toast({
      title: 'Image removed',
      description: 'Profile image has been removed. Don\'t forget to save your changes.',
    });
  };

  const validateForm = (): boolean => {
    // Basic validation
    if (!editableData.name.trim()) {
      toast({
        title: t('profile.validation_error'),
        description: t('profile name required'),
        variant: 'destructive',
      });
      return false;
    }
    
    if (!/^\S+@\S+\.\S+$/.test(editableData.email)) {
      toast({
        title: t('profile.validation_error'),
        description: t('profile.invalid_email'),
        variant: 'destructive',
      });
      return false;
    }
    
    if (!/^\+?[0-9\s-]{10,}$/.test(editableData.phone)) {
      toast({
        title: t('profile validation error'),
        description: t('profile.invalid_phone'),
        variant: 'destructive',
      });
      return false;
    }
    
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }
    
    setIsSaving(true);
    
    try {
      // Simulate API call
      setTimeout(() => {
        const updatedData = { ...editableData };
        
        // Save to localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('userProfile', JSON.stringify(updatedData));
          // Notify other components about the update
          window.dispatchEvent(new CustomEvent('profileUpdated', { 
            detail: { userData: updatedData }
          }));
        }
        
        setUserData(updatedData);
        setIsEditing(false);
        
        toast({
          title: t('profile.update_success_title'),
          description: t('profile.update_success_message'),
        });
      }, 1000);
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: t('profile.update_error_title'),
        description: t('profile.update_error_message'),
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <div className="space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
              <Skeleton className="h-10 w-32" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-1">
                <Skeleton className="h-96 rounded-lg" />
              </div>
              <div className="md:col-span-2">
                <Skeleton className="h-96 rounded-lg" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t('profile.title')}</h1>
            <p className="text-muted-foreground">
              {t('profile.subtitle')}
            </p>
          </div>
          {isEditing ? (
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button 
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
                className="w-full sm:w-auto"
              >
                {t('profile.cancel')}
              </Button>
              <Button 
                onClick={handleSave}
                disabled={isSaving}
                className="w-full sm:w-auto"
              >
                {isSaving ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t('profile.saving')}
                  </span>
                ) : t('profile.save')}
              </Button>
            </div>
          ) : (
            <Button 
              variant="outline"
              onClick={() => setIsEditing(true)}
              className="w-full sm:w-auto"
            >
              {t('profile.edit')}
            </Button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                      <AvatarImage 
                        src={isEditing ? (editableData.profileImage || "/placeholder-user.jpg") : (userData.profileImage || "/placeholder-user.jpg")} 
                        alt={userData.name} 
                      />
                      <AvatarFallback className="bg-blue-500 text-white text-lg">
                        {userData.name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <div className="absolute -bottom-2 -right-2 flex gap-1">
                        <label className="bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors shadow-lg">
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={handleImageUpload}
                          />
                          <Camera className="h-4 w-4" />
                        </label>
                        {(editableData.profileImage || userData.profileImage) && (
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            className="rounded-full p-2 h-8 w-8"
                            onClick={removeImage}
                          >
                            ×
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="w-full space-y-4">
                    {isEditing && (
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <Upload className="h-4 w-4" />
                          Upload Profile Picture
                        </Label>
                        <div className="flex flex-col space-y-2">
                          <label className="flex items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleImageUpload}
                            />
                            <div className="flex flex-col items-center space-y-2">
                              <Upload className="h-6 w-6 text-gray-400" />
                              <span className="text-sm text-gray-600">Click to upload image</span>
                              <span className="text-xs text-gray-400">PNG, JPG up to 5MB</span>
                            </div>
                          </label>
                          {(editableData.profileImage || userData.profileImage) && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={removeImage}
                              className="w-full"
                            >
                              Remove Image
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('profile.fields.name')}</Label>
                      {isEditing ? (
                        <Input
                          id="name"
                          name="name"
                          value={editableData.name}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder={t('profile.fields.name')}
                        />
                      ) : (
                        <div className="p-2 border rounded-md bg-muted/50">
                          {userData.name}
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('profile.fields.email')}</Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={editableData.email}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder={t('profile.fields.email')}
                        />
                      ) : (
                        <div className="p-2 border rounded-md bg-muted/50">
                          {userData.email}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t(' User Infomation')}</CardTitle>
                <CardDescription>
                  {t('profile user info desc')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('User phone')}</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={editableData.phone}
                        onChange={handleInputChange}
                        placeholder={t('profile.phone')}
                      />
                    ) : (
                      <div className="p-2 border rounded-md bg-muted/50">
                        {userData.phone}
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="aadhaar">{t('profile.aadhaar')}</Label>
                    {isEditing ? (
                      <Input
                        id="aadhaar"
                        name="aadhaar"
                        value={editableData.aadhaar}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        maxLength={14}
                        placeholder={t('profile.aadhaar')}
                      />
                    ) : (
                      <div className="p-2 border rounded-md bg-muted/50">
                        {userData.aadhaar}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">{t('profile.address')}</Label>
                    {isEditing ? (
                      <Input  
                        id="address"
                        name="address"
                        value={editableData.address}
                        onChange={handleInputChange}
                        placeholder={t('profile.address')}
                      />
                    ) : (
                      <div className="p-2 border rounded-md bg-muted/50 min-h-10">
                        {userData.address}
                      </div>
                    )}
                  </div>
                  
                  {isEditing && (
                    <div className="pt-2">
                      <p className="text-sm text-muted-foreground mb-2">
                        {t('profile.save_changes_note')}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
