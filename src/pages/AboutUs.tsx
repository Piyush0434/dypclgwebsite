import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Award, Users, BookOpen, Building2, Target, Heart, Lightbulb, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const AboutUs = () => {
  const stats = [
    { icon: Award, label: 'NAAC A+ Accredited', value: 'Grade A+' },
    { icon: Users, label: 'Students Enrolled', value: '3000+' },
    { icon: BookOpen, label: 'Academic Programs', value: '15+' },
    { icon: Building2, label: 'Years of Excellence', value: '40+' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Committed to maintaining the highest standards in education and research.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Upholding ethical values and transparency in all our endeavors.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Fostering creativity and encouraging out-of-the-box thinking.'
    },
    {
      icon: Shield,
      title: 'Responsibility',
      description: 'Building socially responsible engineers who contribute to society.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[140px]">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our Institution</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Four decades of excellence in shaping future engineers and innovators
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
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

        {/* About Content */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6 text-center">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Established with a vision to provide quality technical education, DY Patil College of 
                  Engineering and Technology has been a beacon of excellence for over four decades. 
                  An autonomous institute affiliated to Savitribai Phule Pune University, we have 
                  consistently strived to bridge the gap between academic knowledge and industry requirements.
                </p>
                <p>
                  Our campus, spread across a sprawling area in Pimpri, Pune, houses state-of-the-art 
                  laboratories, modern classrooms, well-stocked libraries, and comprehensive sports facilities. 
                  We believe in holistic development, nurturing not just academic excellence but also 
                  leadership qualities, ethical values, and social responsibility.
                </p>
                <p>
                  With a distinguished faculty comprising experienced academicians and industry experts, 
                  we ensure that our students receive a world-class education that prepares them for 
                  global challenges. Our strong industry partnerships and robust placement cell have 
                  consistently helped our graduates secure positions in leading national and international organizations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Vision & Mission</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-bold text-primary mb-4">Vision</h3>
                    <p className="text-muted-foreground">
                      To emerge as a leading institution of higher learning in technical education, 
                      fostering innovation, research, and holistic development of students to meet 
                      global challenges and contribute to nation building.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-2xl font-bold text-primary mb-4">Mission</h3>
                    <p className="text-muted-foreground">
                      To provide quality education through innovative teaching-learning processes, 
                      promote research and development activities, nurture industry-ready professionals 
                      with strong ethical values, and establish strong academia-industry linkages for 
                      sustainable societal development.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Accreditations */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Accreditations & Recognition</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4 text-muted-foreground">
                    <div className="flex items-start gap-4">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">NAAC Accreditation</h4>
                        <p>Accredited by National Assessment and Accreditation Council (NAAC) with A+ Grade</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Autonomous Status</h4>
                        <p>Granted autonomous status by UGC, enabling academic flexibility and innovation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">NBA Accreditation</h4>
                        <p>Multiple programs accredited by National Board of Accreditation (NBA)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">University Affiliation</h4>
                        <p>Affiliated to Savitribai Phule Pune University (SPPU)</p>
                      </div>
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

export default AboutUs;