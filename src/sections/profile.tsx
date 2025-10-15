import { User, Phone, Mail } from 'lucide-react';

const ResumeComponent = () => {
  const contactInfo = [
    { icon: User, text: '06 - 01 - 1998' },
    { icon: Phone, text: '(+84) 782 545 761' },
    { icon: Mail, text: 'dchy.design@gmail.com' },
  ];

  const technicalSkills = [
    { name: 'Ai', label: 'Adobe Illustrator' },
    { name: 'Ps', label: 'Adobe Photoshop' },
    { name: 'Id', label: 'Adobe InDesign' },
    { name: 'Lr', label: 'Adobe Lightroom' },
    { name: '∞', label: 'Mirror' },
  ];

  const interests = [
    'travelling',
    'reading',
    'researching',
    'singing',
    'playing sports',
    'design thinking',
  ];

  const education = [
    {
      years: '2018 - 2020',
      institution: 'Khanh Hoa University',
      degree: '2D Graphic Design',
      award: '"UKH Uniform Design" - 1st prize',
    },
    {
      years: '2016 - 2018',
      institution: 'Van Lang University',
      degree: '2D Graphic Design',
    },
  ];

  const experience = [
    {
      years: '2020 - now',
      title: 'Freelancer / Graphic Designer',
    },
    {
      years: '2024 - 2025',
      title: 'Menas Vietnam by Sovico Group / Graphic Designer',
      description: 'design branding, POSM, social media,...',
    },
    {
      years: '2023 - 2024',
      title: 'Ga Group / Leader - Graphic Design Team',
      description: 'design branding, POSM, social media,...',
    },
    {
      years: '2022 - 2023',
      title: 'Demad Agency / Graphic Designer',
      description: 'design branding, POSM, social media,...',
    },
    {
      years: '2019 - 2020',
      title: 'Gonsala Hotel / Graphic Designer',
    },
    {
      years: '',
      title: 'Vilian Agency / Internship Graphic Designer',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-slate-100 p-8 md:p-12 lg:p-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column */}
        <div className="space-y-12">
          {/* Contact Section */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">contact</h2>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-lg">{item.text}</span>
                </div>
              ))}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-900 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">Be</span>
                </div>
                <span className="text-lg">behance.net/duchuytd</span>
              </div>
            </div>
          </section>

          {/* Technical Skills Section */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">technical skills</h2>
            <div className="flex flex-wrap gap-4">
              {technicalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="w-16 h-16 bg-black rounded-xl flex items-center justify-center"
                  title={skill.label}
                >
                  <span className="text-white font-bold text-2xl">{skill.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Interests Section */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">interests</h2>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-5 py-2.5 border-2 border-black rounded-full text-base hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-colors cursor-pointer"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-12">
          {/* Education Section */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8">education</h2>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-lg font-medium flex-shrink-0">{edu.years}</span>
                    <div className="flex-1 text-right">
                      <h3 className="text-lg font-bold">{edu.institution}</h3>
                      <p className="text-base">{edu.degree}</p>
                    </div>
                  </div>
                  {edu.award && (
                    <div className="flex justify-end">
                      <div className="border-2 border-black rounded-full px-4 py-1.5 inline-block">
                        <span className="text-sm font-medium italic">{edu.award}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8">experience</h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-start justify-between gap-4">
                    {exp.years && (
                      <span className="text-lg font-medium flex-shrink-0">{exp.years}</span>
                    )}
                    <div className={`flex-1 ${exp.years ? 'text-right' : 'text-right pr-36'}`}>
                      <h3 className="text-lg font-bold">{exp.title}</h3>
                      {exp.description && (
                        <p className="text-base text-gray-700">{exp.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeComponent;