import { forwardRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { BookOpen, GraduationCap } from 'lucide-react';

const CourseStructureSection = forwardRef<HTMLElement>((props, ref) => {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      className="section-padding"
    >
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Course Structure
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive curriculum designed to build strong foundations and excel in academics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Junior Classes */}
          <Card className="border-2 hover:shadow-soft transition-shadow duration-300">
            <CardHeader className="bg-accent/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Junior Classes</CardTitle>
                  <CardDescription className="text-base">Classes 1 to 5</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-3">All Primary Subjects</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>English Language & Literature</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Hindi Language</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Mathematics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Environmental Studies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>General Knowledge</span>
                  </li>
                </ul>
              </div>
              
              <Separator />
              
              <div className="bg-accent/20 p-4 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-1">Taught by:</p>
                <p className="text-primary font-semibold">Prshanti Mam</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Comprehensive coverage of all primary subjects
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Senior Classes */}
          <Card className="border-2 hover:shadow-soft transition-shadow duration-300">
            <CardHeader className="bg-secondary/30">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Senior Classes</CardTitle>
                  <CardDescription className="text-base">Classes 6 to 10</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Subject-wise Teaching</h4>
                
                <div className="space-y-4">
                  <div className="bg-accent/20 p-4 rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-2">Languages</p>
                    <ul className="space-y-1 text-muted-foreground text-sm mb-2">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Hindi</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>English</span>
                      </li>
                    </ul>
                    <p className="text-xs text-primary font-semibold">By Prshanti Mam</p>
                  </div>

                  <div className="bg-primary/5 p-4 rounded-lg">
                    <p className="text-sm font-medium text-foreground mb-2">Core Sciences</p>
                    <ul className="space-y-1 text-muted-foreground text-sm mb-2">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Mathematics</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Science (Physics, Chemistry, Biology)</span>
                      </li>
                    </ul>
                    <p className="text-xs text-primary font-semibold">By Suryaprakash Sir</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
});

CourseStructureSection.displayName = 'CourseStructureSection';

export default CourseStructureSection;
