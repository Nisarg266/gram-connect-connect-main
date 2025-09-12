import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

const GrievancesContent = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{t('grievances.title')}</h1>
            <p className="text-muted-foreground">
              {t('grievances.subtitle')}
            </p>
          </div>
          <Button className="w-full md:w-auto">
            {t('grievances.lodge_grievance')}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('grievances.your_grievances')}</CardTitle>
            <CardDescription>
              {t('grievances.view_all_grievances')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {t('grievances.no_grievances')}
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

const Grievances = () => {
  return <GrievancesContent />;
};

export default Grievances;
