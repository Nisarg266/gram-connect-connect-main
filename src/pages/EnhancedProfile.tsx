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
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  Edit3, 
  Check, 
  X, 
  Camera,
  Shield,
  Calendar,
  Award,
  FileText
} from 'lucide-react';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  aadhaar: string;
  dateOfBirth?: string;
  gender?: string;
  occupation?: string;
  income?: string;
  profileImage?: string;
  [key: string]: string | undefined;
}

interface ProfileStats {
  totalApplications: number;
  approvedApplications: number;
  pendingApplications: number;
  profileCompletion: number;
}

const EnhancedProfile = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('personal');
  
  // Get user data from localStorage or use default
  const getInitialUserData = (): UserData => {
    if (typeof window !== 'undefined') {
      try {
        const savedData = localStorage.getItem('enhancedUserProfile');
        if (savedData) {
          return JSON.parse(savedData);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    // Default enhanced user data
    return {
      id: 'user-001',
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      address: '123 Main Street, Mumbai, Maharashtra, 400001',
      aadhaar: '1234 5678 9012',
      dateOfBirth: '1990-01-15',
      gender: 'Male',
      occupation: 'Software Engineer',
      income: '500000',
      profileImage: ''
    };
  };

  const getProfileStats = (): ProfileStats => {
    if (typeof window !== 'undefined') {
      try {
        const savedStats = localStorage.getItem('userProfileStats');
        if (savedStats) {
          return JSON.parse(savedStats);
        }
      } catch (error) {
        console.error('Error parsing profile stats:', error);
      }
    }
    
    return {
      totalApplications: 12,
      approvedApplications: 8,
      pendingApplications: 4,
      profileCompletion: 85
    };
  };

  const [userData, setUserData] = useState<UserData>(() => getInitialUserData());
  const [editableData, setEditableData] = useState<UserData>({ ...getInitialUserData() });
  const [profileStats, setProfileStats] = useState<ProfileStats>(() => getProfileStats());

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isEditing) {
      setEditableData({ ...userData });
    }
  }, [isEditing, userData]);

  const calculateProfileCompletion = (data: UserData): number => {
    const requiredFields = ['name', 'email', 'phone', 'address', 'aadhaar', 'dateOfBirth', 'gender', 'occupation'];
    const completedFields = requiredFields.filter(field => data[field] && data[field]!.trim() !== '');
    return Math.round((completedFields.length / requiredFields.length) * 100);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditableData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setEditableData(prev => ({
          ...prev,
          profileImage: event.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = (): boolean => {
    if (!editableData.name?.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Name is required',
        variant: 'destructive',
      });
      return false;
    }
    
    if (!/^\S+@\S+\.\S+$/.test(editableData.email || '')) {
      toast({
        title: 'Validation Error',
        description: 'Please enter a valid email address',
        variant: 'destructive',
      });
      return false;
    }
    
    if (!/^\+?[0-9\s-]{10,}$/.test(editableData.phone || '')) {
      toast({
        title: 'Validation Error',
        description: 'Please enter a valid phone number',
        variant: 'destructive',
      });
      return false;
    }
    
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }
    
    setIsSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const updatedData = { ...editableData };
      const newCompletion = calculateProfileCompletion(updatedData);
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('enhancedUserProfile', JSON.stringify(updatedData));
        
        const updatedStats = { ...profileStats, profileCompletion: newCompletion };
        localStorage.setItem('userProfileStats', JSON.stringify(updatedStats));
        setProfileStats(updatedStats);
        
        // Notify other components about the update
        window.dispatchEvent(new CustomEvent('profileUpdated', { 
          detail: { userData: updatedData }
        }));
      }
      
      setUserData(updatedData);
      setIsEditing(false);
      
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
      });
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: 'Update Failed',
        description: 'Failed to update profile. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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
            <div className="grid gap-6 lg:grid-cols-4">
              <div className="lg:col-span-1">
                <Skeleton className="h-96 rounded-lg" />
              </div>
              <div className="lg:col-span-3">
                <Skeleton className="h-96 rounded-lg" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Enhanced Profile</h1>
            <p className="text-gray-600">
              Manage your personal information and account settings
            </p>
          </div>
          {isEditing ? (
            <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <Button 
                variant="outline"
                onClick={() => setIsEditing(false)}
                disabled={isSaving}
                className="w-full sm:w-auto"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button 
                onClick={handleSave}
                disabled={isSaving}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
              >
                {isSaving ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </span>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          ) : (
            <Button 
              variant="outline"
              onClick={() => setIsEditing(true)}
              className="w-full lg:w-auto border-blue-200 hover:bg-blue-50"
            >
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Left Sidebar - Profile Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                      <AvatarImage 
                        src={userData.profileImage || "/placeholder-user.jpg"} 
                        alt={userData.name} 
                      />
                      <AvatarFallback className="bg-blue-500 text-white text-lg">
                        {userData.name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <label className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700 transition-colors shadow-lg">
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                        <Camera className="h-4 w-4" />
                      </label>
                    )}
                  </div>
                  
                  <div className="text-center space-y-1">
                    <h3 className="font-semibold text-lg text-gray-900">{userData.name}</h3>
                    <p className="text-sm text-gray-600">{userData.email}</p>
                    <Badge variant="secondary" className="mt-2">
                      ID: {userData.id}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profile Completion */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Award className="mr-2 h-5 w-5 text-yellow-500" />
                  Profile Completion
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Completed</span>
                    <span className="font-semibold">{profileStats.profileCompletion}%</span>
                  </div>
                  <Progress value={profileStats.profileCompletion} className="h-2" />
                  <p className="text-xs text-gray-600">
                    Complete your profile to unlock all features
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-green-500" />
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Applications</span>
                    <Badge variant="outline">{profileStats.totalApplications}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Approved</span>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      {profileStats.approvedApplications}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Pending</span>
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                      {profileStats.pendingApplications}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <CardHeader>
                  <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                    <TabsTrigger value="personal" className="flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      Personal Info
                    </TabsTrigger>
                    <TabsTrigger value="contact" className="flex items-center">
                      <Mail className="mr-2 h-4 w-4" />
                      Contact Details
                    </TabsTrigger>
                    <TabsTrigger value="security" className="flex items-center">
                      <Shield className="mr-2 h-4 w-4" />
                      Security
                    </TabsTrigger>
                  </TabsList>
                </CardHeader>
                
                <CardContent>
                  <TabsContent value="personal" className="space-y-6 mt-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center text-sm font-medium">
                          <User className="mr-2 h-4 w-4" />
                          Full Name
                        </Label>
                        {isEditing ? (
                          <Input
                            id="name"
                            name="name"
                            value={editableData.name}
                            onChange={handleInputChange}
                            placeholder="Enter your full name"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.name}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth" className="flex items-center text-sm font-medium">
                          <Calendar className="mr-2 h-4 w-4" />
                          Date of Birth
                        </Label>
                        {isEditing ? (
                          <Input
                            id="dateOfBirth"
                            name="dateOfBirth"
                            type="date"
                            value={editableData.dateOfBirth}
                            onChange={handleInputChange}
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.dateOfBirth ? new Date(userData.dateOfBirth).toLocaleDateString() : 'Not provided'}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender" className="text-sm font-medium">
                          Gender
                        </Label>
                        {isEditing ? (
                          <select
                            id="gender"
                            name="gender"
                            value={editableData.gender}
                            onChange={handleInputChange}
                            className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                          >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                          </select>
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.gender || 'Not provided'}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="occupation" className="text-sm font-medium">
                          Occupation
                        </Label>
                        {isEditing ? (
                          <Input
                            id="occupation"
                            name="occupation"
                            value={editableData.occupation}
                            onChange={handleInputChange}
                            placeholder="Enter your occupation"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.occupation || 'Not provided'}
                          </div>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="contact" className="space-y-6 mt-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center text-sm font-medium">
                          <Mail className="mr-2 h-4 w-4" />
                          Email Address
                        </Label>
                        {isEditing ? (
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={editableData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.email}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center text-sm font-medium">
                          <Phone className="mr-2 h-4 w-4" />
                          Phone Number
                        </Label>
                        {isEditing ? (
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={editableData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.phone}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="flex items-center text-sm font-medium">
                        <MapPin className="mr-2 h-4 w-4" />
                        Address
                      </Label>
                      {isEditing ? (
                        <Input
                          id="address"
                          name="address"
                          value={editableData.address}
                          onChange={handleInputChange}
                          placeholder="Enter your complete address"
                          className="border-gray-300 focus:border-blue-500"
                        />
                      ) : (
                        <div className="p-3 border rounded-md bg-gray-50 min-h-10">
                          {userData.address}
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="security" className="space-y-6 mt-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="aadhaar" className="flex items-center text-sm font-medium">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Aadhaar Number
                        </Label>
                        {isEditing ? (
                          <Input
                            id="aadhaar"
                            name="aadhaar"
                            value={editableData.aadhaar}
                            onChange={handleInputChange}
                            maxLength={14}
                            placeholder="Enter your Aadhaar number"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.aadhaar}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="income" className="text-sm font-medium">
                          Annual Income (₹)
                        </Label>
                        {isEditing ? (
                          <Input
                            id="income"
                            name="income"
                            type="number"
                            value={editableData.income}
                            onChange={handleInputChange}
                            placeholder="Enter your annual income"
                            className="border-gray-300 focus:border-blue-500"
                          />
                        ) : (
                          <div className="p-3 border rounded-md bg-gray-50">
                            {userData.income ? `₹${parseInt(userData.income).toLocaleString('en-IN')}` : 'Not provided'}
                          </div>
                        )}
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Security Settings</h4>
                      <div className="grid gap-4">
                        <Card className="p-4 border-l-4 border-l-green-500 bg-green-50">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-medium text-green-900">Two-Factor Authentication</h5>
                              <p className="text-sm text-green-700">Add an extra layer of security to your account</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-green-300">
                              Enable
                            </Button>
                          </div>
                        </Card>

                        <Card className="p-4 border-l-4 border-l-blue-500 bg-blue-50">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-medium text-blue-900">Password</h5>
                              <p className="text-sm text-blue-700">Last changed 30 days ago</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-blue-300">
                              Change
                            </Button>
                          </div>
                        </Card>
                      </div>
                    </div>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EnhancedProfile;