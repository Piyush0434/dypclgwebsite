import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GraduationCap, Cpu, Cog, Lightbulb, Briefcase, FlaskConical, BookOpen, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const iconMap: Record<string, any> = {
  Cpu,
  Cog,
  Lightbulb,
  FlaskConical,
  Briefcase,
  GraduationCap,
};

const Academics = () => {
  const { data: departments, isLoading } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('created_at');
      
      if (error) throw error;
      return data;
    },
  });

  const programs = [
    {
      level: 'Undergraduate',
      description: 'B.E. / B.Tech programs with choice-based credit system',
      duration: '4 Years',
      intake: '720 Students'
    },
    {
      level: 'Postgraduate',
      description: 'M.E. / M.Tech programs in specialized domains',
      duration: '2 Years',
      intake: '120 Students'
    },
    {
      level: 'Doctoral',
      description: 'Ph.D. programs in Engineering and Technology',
      duration: 'Flexible',
      intake: '40 Students'
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Choice Based Credit System',
      description: 'Flexible curriculum allowing students to choose electives based on their interests'
    },
    {
      icon: Award,
      title: 'Industry Partnerships',
      description: 'Collaborations with leading companies for internships and placements'
    },
    {
      icon: FlaskConical,
      title: 'Research Opportunities',
      description: 'Active research centers and labs with state-of-the-art equipment'
    },
    {
      icon: GraduationCap,
      title: 'Expert Faculty',
      description: 'Experienced professors with industry and academic expertise'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[140px]">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Comprehensive engineering education across multiple disciplines
            </p>
          </div>
        </section>

        {/* Program Levels */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Program Levels</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {programs.map((program, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl text-primary">{program.level}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">{program.description}</p>
                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Duration:</span>
                        <span className="text-sm text-muted-foreground">{program.duration}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Total Intake:</span>
                        <span className="text-sm text-muted-foreground">{program.intake}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Departments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                Array(6).fill(0).map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-12 w-12 rounded-lg" />
                        <Skeleton className="h-6 w-40" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-16 w-full" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                departments?.map((dept) => {
                  const Icon = iconMap[dept.icon] || Cpu;
                  return (
                    <Card key={dept.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                      <CardHeader>
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-lg">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <CardTitle className="text-xl">{dept.name}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{dept.description}</p>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* Academic Features */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Academic Excellence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curriculum Details */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Curriculum Structure</h2>
              <Tabs defaultValue="ug" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="ug">Undergraduate</TabsTrigger>
                  <TabsTrigger value="pg">Postgraduate</TabsTrigger>
                  <TabsTrigger value="phd">Doctoral</TabsTrigger>
                </TabsList>
                <TabsContent value="ug" className="mt-6">
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Program Structure</h4>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2">
                          <li>8 Semesters spanning 4 years</li>
                          <li>Choice Based Credit System (CBCS)</li>
                          <li>Core courses, electives, and open electives</li>
                          <li>Mandatory internships and project work</li>
                          <li>Industry-oriented curriculum with practical training</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="pg" className="mt-6">
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Program Structure</h4>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2">
                          <li>4 Semesters spanning 2 years</li>
                          <li>Specialized coursework in chosen domain</li>
                          <li>Research-oriented curriculum</li>
                          <li>Dissertation and thesis work</li>
                          <li>Industry collaborations and consultancy projects</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="phd" className="mt-6">
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                      <div>
                        <h4 className="font-semibold text-primary mb-2">Program Structure</h4>
                        <ul className="list-disc list-inside text-muted-foreground space-y-2">
                          <li>Minimum 3 years, flexible duration</li>
                          <li>Coursework and comprehensive examination</li>
                          <li>Original research under expert guidance</li>
                          <li>Publications in reputed journals</li>
                          <li>Thesis defense and viva-voce</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Academics;