const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Get In Touch</h2>
        
        <div className="bg-linear-to-br from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <div className="text-center mb-8">
            <p className="text-xl mb-4">
              I'm always interested in new opportunities and collaborations!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-4">
                <p>📧 Email: gordon.andygordon962@gmail.com</p>
                <p>📱 Phone: 078 96083 836 </p>
                <p>📍 Location: Mulindi tss High School</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4">Send Message</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 placeholder-white focus:outline-none focus:bg-opacity-30"
                />
                <input 
                  type="email" 
                  placeholder="Your Email"
                  className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 placeholder-white focus:outline-none focus:bg-opacity-30"
                />
                <textarea 
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-4 py-2 rounded-lg bg-white bg-opacity-20 placeholder-white focus:outline-none focus:bg-opacity-30"
                ></textarea>
                <button 
                  type="submit"
                  className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;