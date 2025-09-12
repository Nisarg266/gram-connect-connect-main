import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const ApplicationsContent = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t('applications.title')}</h1>
            <p className="text-muted-foreground">
              {t('applications.subtitle')}
            </p>
          </div>
          <Button className="w-full md:w-auto">
            {t('applications.new_application')}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('applications.your_applications')}</CardTitle>
            <CardDescription>
              {t('applications.view_all_applications')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {t('applications.no_applications')}
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

const Applications = () => {
  return <ApplicationsContent />;
};

export default Applications;
