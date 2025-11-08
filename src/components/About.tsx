import { Award, Users, BookOpen, Building2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export const About = () => {
  const stats = [
    { icon: Award, label: 'NAAC A+ Accredited', value: 'Grade A+' },
    { icon: Users, label: 'Students Enrolled', value: '3000+' },
    { icon: BookOpen, label: 'Academic Programs', value: '15+' },
    { icon: Building2, label: 'Years of Excellence', value: '40+' },
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">About Our Institution</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            DY Patil College of Engineering and Technology is an autonomous institute affiliated to 
            Savitribai Phule Pune University, established with a vision to provide quality technical education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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

        <div className="prose prose-lg max-w-none">
          <div className="bg-card rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-4">Vision & Mission</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold text-primary mb-3">Vision</h4>
                <p className="text-foreground">
                  To emerge as a leading institution of higher learning in technical education, 
                  fostering innovation, research, and holistic development of students to meet 
                  global challenges.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-primary mb-3">Mission</h4>
                <p className="text-foreground">
                  To provide quality education through innovative teaching-learning processes, 
                  promote research and development, and nurture industry-ready professionals with 
                  strong ethical values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
