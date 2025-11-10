const Skills = () => {
  const skills = [
    { name: 'HTML', level: 94 },
    { name: 'CSS', level: 90},
    { name: 'JavaScript', level:65 },
    { name: 'React.js', level: 85 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'Git/GitHub', level: 78 },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">My Skills</h2>
        
        <div className="sidebar-grid">
          {skills.map((skill, index) => (
            <div key={index} className="bg-blue-50 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-blue-700 mb-2">{skill.name}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 mt-2">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;