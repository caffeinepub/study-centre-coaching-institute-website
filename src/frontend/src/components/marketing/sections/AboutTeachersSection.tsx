import { forwardRef } from 'react';
import TeacherCard from '../TeacherCard';

const AboutTeachersSection = forwardRef<HTMLElement>((props, ref) => {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      className="section-padding bg-muted/30"
    >
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Meet Our Expert Teachers
          </h2>
          <p className="text-lg text-muted-foreground">
            Our dedicated faculty brings years of experience and passion for teaching, 
            ensuring every student receives the best education.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <TeacherCard
            name="Suryaprakash Sir"
            image="/assets/generated/teacher-suryaprakash-avatar.dim_512x512.png"
            specialty="Mathematics & Science Specialist"
            classes="Classes 6 to 10"
            subjects={['Mathematics', 'Science']}
            description="Expert in making complex concepts simple and engaging for students."
          />
          
          <TeacherCard
            name="Prshanti Mam"
            image="/assets/generated/teacher-prshanti-avatar.dim_512x512.png"
            specialty="Language & Primary Education Specialist"
            classes="Classes 1 to 10"
            subjects={['All Primary Subjects (Classes 1-5)', 'Hindi (Classes 6-10)', 'English (Classes 6-10)']}
            description="Passionate about building strong foundations in language and primary education."
          />
        </div>
      </div>
    </section>
  );
});

AboutTeachersSection.displayName = 'AboutTeachersSection';

export default AboutTeachersSection;
