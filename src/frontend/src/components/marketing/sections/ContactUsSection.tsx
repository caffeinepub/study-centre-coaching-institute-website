import { forwardRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

const ContactUsSection = forwardRef<HTMLElement>((props, ref) => {
  const phoneNumber = '9839563272';
  const whatsappLink = `https://wa.me/91${phoneNumber}`;

  return (
    <section
      ref={ref}
      tabIndex={-1}
      className="section-padding"
    >
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to start your learning journey? Contact us today for enrollment or any queries.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 shadow-soft">
            <CardHeader className="text-center bg-accent/20">
              <CardTitle className="text-2xl">Contact Study Centre</CardTitle>
              <CardDescription className="text-base">
                We're here to help you succeed
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Phone Contact */}
                <div className="flex items-start gap-4 p-6 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">Call Us</h3>
                    <a
                      href={`tel:+91${phoneNumber}`}
                      className="text-xl font-bold text-primary hover:underline"
                    >
                      {phoneNumber}
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">
                      Available for inquiries
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4 p-6 rounded-lg bg-secondary/20 border border-secondary/40">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/30 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">WhatsApp</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Quick response via chat
                    </p>
                    <Button
                      asChild
                      size="sm"
                      className="bg-[#25D366] hover:bg-[#20BA5A] text-white"
                    >
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <SiWhatsapp className="w-4 h-4" />
                        Chat on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t border-border">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">Class Timings</h4>
                    <p className="text-sm text-muted-foreground">
                      Flexible batches available
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">Visit Us</h4>
                    <p className="text-sm text-muted-foreground">
                      Contact for location details
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg text-center">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Ready to Enroll?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Join hundreds of successful students at Study Centre
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary hover:bg-primary/90"
                  >
                    <a href={`tel:+91${phoneNumber}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-2"
                  >
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SiWhatsapp className="w-4 h-4 mr-2" />
                      WhatsApp Us
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
});

ContactUsSection.displayName = 'ContactUsSection';

export default ContactUsSection;
