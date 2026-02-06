import { forwardRef } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { IndianRupee, CheckCircle2 } from 'lucide-react';

const FeeScheduleSection = forwardRef<HTMLElement>((props, ref) => {
  const feeData = [
    { classes: 'Class 1 & 2', fee: 500 },
    { classes: 'Class 3 & 4', fee: 700 },
    { classes: 'Class 5 & 6', fee: 900 },
    { classes: 'Class 7 & 8', fee: 1100 },
    { classes: 'Class 9 & 10', fee: 1300 },
  ];

  return (
    <section
      ref={ref}
      tabIndex={-1}
      className="section-padding bg-muted/30"
    >
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Fee Schedule
          </h2>
          <p className="text-lg text-muted-foreground">
            Affordable and transparent pricing for quality eduaction sice 25 years.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 shadow-soft">
            <CardHeader className="text-center bg-accent/20">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <IndianRupee className="w-6 h-6 text-primary" />
                Monthly Fees
              </CardTitle>
              <CardDescription className="text-base">
                Simple and transparent pricing structure
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Desktop Table */}
              <div className="hidden sm:block">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="text-base font-semibold">Classes</TableHead>
                      <TableHead className="text-base font-semibold text-right">Monthly Fee</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeData.map((row, index) => (
                      <TableRow key={index} className="hover:bg-accent/10">
                        <TableCell className="font-medium text-base">{row.classes}</TableCell>
                        <TableCell className="text-right">
                          <span className="inline-flex items-center gap-1 text-lg font-semibold text-primary">
                            <IndianRupee className="w-4 h-4" />
                            {row.fee}
                          </span>
                          <span className="text-muted-foreground text-sm ml-1">/month</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Stacked Layout */}
              <div className="sm:hidden space-y-3">
                {feeData.map((row, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-accent/10 border border-border"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{row.classes}</p>
                      <p className="text-xs text-muted-foreground">Monthly Fee</p>
                    </div>
                    <div className="text-right">
                      <p className="inline-flex items-center gap-1 text-xl font-bold text-primary">
                        <IndianRupee className="w-5 h-5" />
                        {row.fee}
                      </p>
                      <p className="text-xs text-muted-foreground">/month</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  What's Included
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Expert faculty guidance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Study materials and resources</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Regular assessments and feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">✓</span>
                    <span>Doubt clearing sessions</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
});

FeeScheduleSection.displayName = 'FeeScheduleSection';

export default FeeScheduleSection;
