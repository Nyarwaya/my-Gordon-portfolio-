import { useState, useEffect } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ['Software Developer', 'UX/UI Developer', 'Student Developer'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, roles]);

  return (
    <section className="min-h-screen bg-linear-to-br from-blue-600 to-purple-700 flex items-center">
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-white">
          <h1 className="text-5xl font-bold mb-4">
            Hi, I'm <span className="text-yellow-300">Gordon Andy</span>
          </h1>
          
          <div className="text-2xl mb-6 h-8">
            I'm a{' '}
            <span className="text-yellow-400 font-semibold">
              {text}
            </span>
            <span className="ml-1 animate-pulse">|</span>
          </div>

          <p className="text-lg mb-8 opacity-90">
            Passionate about creating amazing web experiences and learning new technologies
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects" 
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition text-center"
            >
              View My Work
            </a>
          </div>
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