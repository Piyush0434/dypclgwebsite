import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TrendingUp, Briefcase, Users, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Placements = () => {
  const stats = [
    { icon: TrendingUp, label: 'Highest Package', value: '₹45 LPA' },
    { icon: Briefcase, label: 'Average Package', value: '₹8.5 LPA' },
    { icon: Users, label: 'Students Placed', value: '92%' },
    { icon: Target, label: 'Companies Visited', value: '150+' },
  ];

  const topRecruiters = [
    'TCS', 'Infosys', 'Wipro', 'Cognizant', 'Accenture',
    'Tech Mahindra', 'L&T Infotech', 'Capgemini', 'IBM', 'Oracle',
    'Microsoft', 'Amazon', 'Google', 'Cisco', 'VMware',
    'Persistent Systems', 'Zensar', 'Cybage', 'Thoughtworks', 'KPMG'
  ];

  const placementHighlights = [
    {
      year: '2023-24',
      placed: '850+',
      companies: '152',
      highest: '₹45 LPA',
      average: '₹8.5 LPA'
    },
    {
      year: '2022-23',
      placed: '820+',
      companies: '145',
      highest: '₹42 LPA',
      average: '₹7.8 LPA'
    },
    {
      year: '2021-22',
      placed: '790+',
      companies: '138',
      highest: '₹38 LPA',
      average: '₹7.2 LPA'
    }
  ];

  const initiatives = [
    {
      title: 'Soft Skills Training',
      description: 'Comprehensive training in communication, presentation, and interpersonal skills'
    },
    {
      title: 'Technical Training',
      description: 'Industry-relevant technical workshops and certification programs'
    },
    {
      title: 'Aptitude Training',
      description: 'Regular practice sessions for quantitative, logical, and verbal reasoning'
    },
    {
      title: 'Mock Interviews',
      description: 'Simulated interview sessions with industry experts and alumni'
    },
    {
      title: 'Resume Building',
      description: 'Guidance for creating impactful resumes and LinkedIn profiles'
    },
    {
      title: 'Group Discussions',
      description: 'Practice sessions for group discussions and case studies'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[140px]">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Placements</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Building successful careers through industry partnerships and training
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Placement Statistics 2023-24</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-primary mb-2">{stat.value}</h3>
                      <p className="text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Year-wise Highlights */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Placement Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {placementHighlights.map((year, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl text-primary text-center">{year.year}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Students Placed</span>
                      <span className="font-bold text-primary">{year.placed}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Companies</span>
                      <span className="font-bold text-primary">{year.companies}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Highest Package</span>
                      <span className="font-bold text-primary">{year.highest}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Average Package</span>
                      <span className="font-bold text-primary">{year.average}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Top Recruiters */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Our Top Recruiters</h2>
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {topRecruiters.map((company, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <p className="font-semibold text-foreground">{company}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Training Initiatives */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Training & Development</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {initiatives.map((initiative, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">{initiative.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{initiative.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Training & Placement Cell */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Training & Placement Cell</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      Our dedicated Training & Placement Cell works tirelessly to bridge the gap between 
                      academic learning and industry requirements. The cell maintains strong relationships 
                      with leading companies across various sectors.
                    </p>
                    <p>
                      We organize regular industry visits, guest lectures, workshops, and internship 
                      programs to expose students to real-world challenges. Our comprehensive training 
                      program ensures that every student is placement-ready with the required technical 
                      and soft skills.
                    </p>
                    <div className="pt-4">
                      <h4 className="font-semibold text-foreground mb-2">Contact Training & Placement Cell:</h4>
                      <p>Email: placement@dypcet.edu.in</p>
                      <p>Phone: +91 20 2567 8950</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Placements;