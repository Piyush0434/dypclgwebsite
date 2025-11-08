import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CheckCircle, Calendar, FileText, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const Admissions = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    program: '',
    qualification: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('admission_inquiries')
        .insert([formData]);

      if (error) throw error;

      toast.success('Application submitted successfully! We will contact you soon.');
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        program: '',
        qualification: '',
        message: ''
      });
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const admissionProcess = [
    {
      icon: FileText,
      title: 'Application',
      description: 'Fill out the online application form with required documents'
    },
    {
      icon: CheckCircle,
      title: 'Eligibility Check',
      description: 'Verification of academic qualifications and entrance exam scores'
    },
    {
      icon: Calendar,
      title: 'Interview',
      description: 'Personal interview and counseling session'
    },
    {
      icon: CreditCard,
      title: 'Admission',
      description: 'Fee payment and final admission confirmation'
    }
  ];

  const programs = [
    'B.E. Computer Engineering',
    'B.E. Information Technology',
    'B.E. Electronics & Telecommunication',
    'B.E. Mechanical Engineering',
    'B.E. Civil Engineering',
    'M.E. Computer Engineering',
    'M.E. VLSI & Embedded Systems',
    'Ph.D. Engineering'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[140px]">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions 2025-26</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              Join our legacy of excellence in technical education
            </p>
          </div>
        </section>

        {/* Admission Process */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Admission Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {admissionProcess.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 bg-primary/10 rounded-full">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary mb-2">{index + 1}</div>
                      <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Eligibility Criteria */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Eligibility Criteria</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">Undergraduate (B.E./B.Tech)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                      <li>10+2 or equivalent with Physics, Chemistry, and Mathematics</li>
                      <li>Minimum 50% aggregate marks (45% for reserved categories)</li>
                      <li>Valid score in JEE Main / MHT-CET</li>
                      <li>Age limit as per university norms</li>
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">Postgraduate (M.E./M.Tech)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                      <li>B.E./B.Tech in relevant discipline</li>
                      <li>Minimum 50% aggregate marks (45% for reserved categories)</li>
                      <li>Valid GATE score (preferred)</li>
                      <li>Entrance examination conducted by the institute</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Fee Structure */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Fee Structure</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="font-medium">Undergraduate Programs (per year)</span>
                      <span className="text-primary font-bold">₹1,50,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="font-medium">Postgraduate Programs (per year)</span>
                      <span className="text-primary font-bold">₹1,00,000</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="font-medium">Doctoral Programs (per year)</span>
                      <span className="text-primary font-bold">₹75,000</span>
                    </div>
                    <p className="text-sm text-muted-foreground pt-2">
                      * Fee structure includes tuition, library, and laboratory charges. Additional fees for hostel and transportation may apply.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-8 text-center">Apply Now</h2>
              <Card>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="full_name">Full Name *</Label>
                      <Input
                        id="full_name"
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="program">Program *</Label>
                      <Select
                        value={formData.program}
                        onValueChange={(value) => setFormData({ ...formData, program: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select program" />
                        </SelectTrigger>
                        <SelectContent>
                          {programs.map((program) => (
                            <SelectItem key={program} value={program}>
                              {program}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="qualification">Highest Qualification *</Label>
                      <Input
                        id="qualification"
                        value={formData.qualification}
                        onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                        placeholder="e.g., 12th Science, B.E. Computer"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Additional Information</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your interests and goals..."
                        rows={4}
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </Button>
                  </form>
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

export default Admissions;