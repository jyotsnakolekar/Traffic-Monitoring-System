import { User, GraduationCap, Code } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  description: string;
}

const professor = {
  name: 'Dr. Sarah Mitchell',
  title: 'Project Guide',
  department: 'Computer Science Department',
};

const developers: TeamMember[] = [
  { name: 'Alex Johnson', role: 'Team Lead', description: 'Architecture & System Design' },
  { name: 'Maria Garcia', role: 'Frontend Developer', description: 'UI/UX & React Components' },
  { name: 'James Chen', role: 'Backend Developer', description: 'API Integration & Data Flow' },
  { name: 'Emma Williams', role: 'Full Stack Developer', description: 'Map Integration & Realtime' },
  { name: 'David Kim', role: 'Frontend Developer', description: 'Animations & Styling' },
  { name: 'Sophie Brown', role: 'QA Engineer', description: 'Testing & Performance' },
  { name: 'Michael Lee', role: 'DevOps', description: 'Deployment & Monitoring' },
];

const TeamSection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-center mb-12">Our Team</h2>

        {/* Professor / Guide */}
        <div className="mb-12">
          <h3 className="text-lg font-medium text-muted-foreground mb-6 text-center">
            Project Guide
          </h3>
          <div className="max-w-md mx-auto">
            <div className="glass-card-hover p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold">{professor.name}</h4>
              <p className="text-sm text-primary font-medium mt-1">{professor.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{professor.department}</p>
            </div>
          </div>
        </div>

        {/* Developers */}
        <div>
          <h3 className="text-lg font-medium text-muted-foreground mb-6 text-center">
            Development Team
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {developers.map((dev, index) => (
              <div
                key={dev.name}
                className="glass-card-hover p-5 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                    {dev.role === 'Team Lead' ? (
                      <User className="w-6 h-6 text-primary" />
                    ) : (
                      <Code className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm truncate">{dev.name}</h4>
                    <p className="text-xs text-primary font-medium mt-0.5">{dev.role}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {dev.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
