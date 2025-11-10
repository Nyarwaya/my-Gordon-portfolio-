const Hero = () => {
  return (
    <section className="min-h-screen bg-linear-to-br from-blue-600 to-purple-700 flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-white">
          <h1 className="text-5xl font-bold mb-4">
            Hi, I'm <span className="text-yellow-300">Gordon Andy</span>
          </h1>
          <p className="text-xl mb-6 opacity-90">
            High School Student & Aspiring Software Developer
          </p>
          <p className="text-lg mb-8 opacity-80">
            Passionate about creating amazing web experiences and learning new technologies
          </p>
          <button className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
            View My Work
          </button>
        </div>
        
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img 
            src="/image.png" 
            alt="Gordon Andy"
            className="rounded-full w-80 h-80 object-cover border-4 border-white mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;