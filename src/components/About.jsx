const About = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">About Me</h2>
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <p className="text-lg text-gray-700 mb-6">
            Hello! I'm Gordon Andy, a passionate high school student diving into the world of 
            software development. I love creating web applications and learning new technologies.
          </p>
          
          <p className="text-lg text-gray-700 mb-6">
            Currently, I'm focusing on mastering React.js, JavaScript, and modern web development 
            tools. I believe in continuous learning and building projects that solve real-world problems.
          </p>
          
          <p className="text-lg text-gray-700">
            When I'm not coding, you can find me exploring new programming concepts, 
            contributing to open-source projects, or learning about the latest tech trends.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;