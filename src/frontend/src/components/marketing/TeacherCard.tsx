import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface TeacherCardProps {
  name: string;
  image: string;
  specialty: string;
  classes: string;
  subjects: string[];
  description: string;
}

export default function TeacherCard({
  name,
  image,
  specialty,
  classes,
  subjects,
  description,
}: TeacherCardProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="overflow-hidden hover:shadow-soft transition-shadow duration-300">
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-4">
          <Avatar className="w-32 h-32 border-4 border-primary/10">
            <AvatarImage src={image} alt={name} />
            <AvatarFallback className="text-2xl bg-primary/10 text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
        </div>
        <h3 className="text-2xl font-bold text-foreground">{name}</h3>
        <p className="text-primary font-medium">{specialty}</p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <Badge variant="secondary" className="mb-3">
            {classes}
          </Badge>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
        </div>
        
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">Subjects:</h4>
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {subject}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
