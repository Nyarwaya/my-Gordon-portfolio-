const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      description: "A modern online shopping platform built with React and Tailwind CSS",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      githubLink: "#"
    },
    {
      title: "Weather App",
      description: "Real-time weather application with beautiful UI and responsive design",
      technologies: ["JavaScript", "API", "CSS"],
      githubLink: "#"
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio website showcasing my projects and skills",
      technologies: ["React", "Tailwind CSS", "React Router"],
      githubLink: "#"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">My Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={project.githubLink} 
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;