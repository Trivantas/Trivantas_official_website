import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle,
  Mail,
  ArrowDown,
} from 'lucide-react';

const APPLICATION_EMAIL = 'jagruti@trivantas.com';
const EMAIL_SUBJECT = 'Application: Marketing Intern - Trivantas';

const Careers = () => {
  const responsibilities = [
    'Research target B2B manufacturing sectors and support lead-generation and outreach campaigns.',
    'Coordinate with engineering and sales teams to showcase client applications and technical strengths.',
    'Track campaign engagement metrics and prepare concise weekly marketing insights.',
  ];

  const requirements = [
    'Pursuing or recently completed a degree in Marketing, Business, Communications, or a related discipline.',
    'Strong written and verbal communication skills with an interest in B2B and industrial technology.',
    'Familiarity with LinkedIn, Canva or basic design tools, and digital marketing fundamentals.',
    'Self-motivated, curious, and comfortable taking ownership of tasks.',
  ];

  const scrollToOpenings = () => {
    const el = document.getElementById('open-positions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const gmailApplyUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${APPLICATION_EMAIL}&su=${encodeURIComponent(
    EMAIL_SUBJECT
  )}`;

  const handleDirectEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isMobile =
      typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      window.open(gmailApplyUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Careers at Trivantas</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
            Join our growing team and gain hands-on B2B marketing experience across industrial sensors,
            filtration, water treatment, and automation solutions.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={scrollToOpenings}
            className="font-semibold shadow-lg"
          >
            View Open Role &amp; Apply
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Open Position */}
      <section id="open-positions" className="py-16 bg-accent/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Open <span className="text-primary">Positions</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Current opportunity open for immediate applications.
            </p>
          </div>

          <Card className="shadow-card border-primary/20">
            <CardContent className="p-8 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-border">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="default">Open Now</Badge>
                    <Badge variant="secondary">Internship</Badge>
                    <Badge variant="outline">Marketing &amp; Growth</Badge>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    Marketing Intern
                  </h3>
                  <div className="flex flex-wrap gap-5 text-sm text-muted-foreground mt-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-primary" />
                      Pune / Hybrid
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      3–6 Months
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-4 w-4 text-primary" />
                      B2B Industrial Marketing
                    </span>
                  </div>
                </div>

                <Button size="lg" asChild className="shrink-0">
                  <a
                    href={`mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}
                    onClick={handleDirectEmailClick}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Apply via Email
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-4">
                    What You&apos;ll Work On
                  </h4>
                  <ul className="space-y-3">
                    {responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-foreground mb-4">
                    What We&apos;re Looking For
                  </h4>
                  <ul className="space-y-3">
                    {requirements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-muted-foreground">
                <span>
                  To apply, send your resume to{' '}
                  <a
                    href={`mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`}
                    onClick={handleDirectEmailClick}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    {APPLICATION_EMAIL}
                  </a>
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Careers;
