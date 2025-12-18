import { GraduationCap } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  description: string;
  avatar: string;
}

const professor = {
  name: 'Dr. Sarah Mitchell',
  title: 'Project Guide',
  department: 'Computer Science Department',
  avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
};

const developers: TeamMember[] = [
  { name: 'Alex Johnson', role: 'Team Lead', description: 'Architecture & System Design', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Maria Garcia', role: 'Frontend Developer', description: 'UI/UX & React Components', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: 'James Chen', role: 'Backend Developer', description: 'API Integration & Data Flow', avatar: 'https://randomuser.me/api/portraits/men/67.jpg' },
  { name: 'Emma Williams', role: 'Full Stack Developer', description: 'Map Integration & Realtime', avatar: 'https://randomuser.me/api/portraits/women/28.jpg' },
  { name: 'David Kim', role: 'Frontend Developer', description: 'Animations & Styling', avatar: 'https://randomuser.me/api/portraits/men/85.jpg' },
  { name: 'Sophie Brown', role: 'QA Engineer', description: 'Testing & Performance', avatar: 'https://randomuser.me/api/portraits/women/17.jpg' },
  { name: 'Michael Lee', role: 'DevOps', description: 'Deployment & Monitoring', avatar: 'https://randomuser.me/api/portraits/men/91.jpg' },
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
              <img 
                src={professor.avatar} 
                alt={professor.name}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-2 ring-primary/20"
              />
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
                  <img 
                    src={dev.avatar} 
                    alt={dev.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0 ring-1 ring-border"
                  />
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
