import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '../context/LanguageContext';
import { FileText, TreePine, Droplets, Sun } from 'lucide-react';

export default function HomePage() {
  const { t } = useLanguage();

  const modules = [
    {
      title: t('reportIssue'),
      description: 'Submit complaints about garbage, street lights, drainage, and other civic issues',
      icon: FileText,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      link: '/complaints',
    },
    {
      title: t('tree'),
      description: 'Request tree saplings and contribute to green cover in your village',
      icon: TreePine,
      color: 'text-green',
      bgColor: 'bg-green-50',
      link: '/trees',
    },
    {
      title: t('water'),
      description: 'Apply for rainwater harvesting implementation at your property',
      icon: Droplets,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      link: '/water',
    },
    {
      title: t('solar'),
      description: 'Apply for solar panel installation under government schemes',
      icon: Sun,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      link: '/solar',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green/10 via-white to-saffron/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-green mb-6 leading-tight">
              {t('platformName')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">{t('platformTagline')}</p>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              Join us in building a sustainable future. Report issues, plant trees, conserve water,
              and adopt solar energy - all through one digital platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/complaints">
                <Button size="lg" className="bg-saffron hover:bg-saffron/90 text-white w-full sm:w-auto">
                  Report an Issue
                </Button>
              </Link>
              <Link to="/trees">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-green text-green hover:bg-green hover:text-white w-full sm:w-auto"
                >
                  Plant a Tree
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-green mb-12">
            Our Initiatives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <Link key={module.link} to={module.link}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green">
                    <CardHeader>
                      <div className={`${module.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                        <Icon className={`h-8 w-8 ${module.color}`} />
                      </div>
                      <CardTitle className="text-xl">{module.title}</CardTitle>
                      <CardDescription className="text-sm">{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="link" className="text-green p-0 h-auto">
                        Learn More →
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-green/5 via-white to-saffron/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-green mb-12">
            Our Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-saffron mb-2">500+</div>
              <div className="text-gray-600">Issues Resolved</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green mb-2">1000+</div>
              <div className="text-gray-600">Trees Planted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Water Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2">100+</div>
              <div className="text-gray-600">Solar Homes</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of citizens working together for a sustainable future. Every action
            counts!
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-white text-green hover:bg-gray-100">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
