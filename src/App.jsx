export default function Portfolio() {
  const skills = [
    "Python",
    "React.js",
    "C++",
    "AI/ML",
    "Data Analysis",
    "SQL",
    "Power BI",
  ];

  const achievements = [
    "Second Position in National Level Hackathon at IIITM Gwalior",
    "Second Position in Hackathon by M.P Police Cyber Suraksha",
    "Finalist in Hackathon at IIT Roorkee",
  ];

  const projects = [
    {
      title: "SatyaNetra – AI-Powered Deepfake Detection System",
      description:
        "Developed an AI-driven system to detect DeepFake videos by analyzing facial and audio inconsistencies for digital media authenticity.",
    },
    {
      title: "Artify – AI-Driven Art Inspiration Platform",
      description:
        "Developed a creative platform using AI techniques like Neural Style Transfer and GANs to generate personalized art inspirations.",
    },
    {
      title: "Speaker Verification System using Machine Learning",
      description:
        "Designed and implemented a speaker verification model to authenticate voices using machine learning techniques.",
    },
    {
      title: "Financial Updates Website",
      description:
        "Developed a website with dedicated sections for daily financial updates and seamless transaction tracking.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-700 opacity-30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500 opacity-20 blur-3xl rounded-full" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-purple-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide text-purple-400">
            VP
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-purple-400 transition">
              About
            </a>
            <a href="#skills" className="hover:text-purple-400 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-purple-400 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-purple-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-purple-400 text-lg mb-4">Software Engineer</p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Vanshika <span className="text-purple-500">Purohit</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-8">
              B.Tech student with a strong foundation in Python, Data
              Science, AI/ML, SQL, and Power BI. Passionate about leveraging
              AI/ML to solve real-world challenges and drive technological
              advancements.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 transition shadow-lg shadow-purple-500/30"
              >
                View Projects
              </a>

              <button className="px-6 py-3 rounded-2xl border border-purple-500 hover:bg-purple-500/10 transition">
                Download Resume
              </button>
            </div>
          </div>

          {/* Right UI Design */}
          <div className="relative flex justify-center items-center">
            <div className="w-[350px] h-[350px] rounded-full bg-purple-700/20 blur-3xl absolute" />

            <div className="relative w-[320px] h-[320px] rounded-full border border-purple-700 flex items-center justify-center backdrop-blur-xl bg-white/5 shadow-2xl shadow-purple-900/40">
              <div className="text-center">
                <div className="text-7xl mb-4">💻</div>
                <h2 className="text-2xl font-bold">AI & Web Developer</h2>
                <p className="text-gray-400 mt-3 px-6">
                  Building modern AI-powered solutions and scalable web
                  applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            About <span className="text-purple-500">Me</span>
          </h2>

          <div className="bg-white/5 backdrop-blur-lg border border-purple-900 rounded-3xl p-8 text-gray-300 leading-relaxed shadow-xl shadow-purple-900/20">
            B.Tech Computer Science & Engineering student with experience in
            AI/ML, Data Analysis, and Web Development. Worked on projects like
            AI-powered Deepfake Detection Systems, Speaker Verification Models,
            and AI-driven Art Inspiration Platforms. Winner and finalist in
            multiple national-level hackathons, demonstrating strong
            problem-solving and innovation skills.
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Technical <span className="text-purple-500">Skills</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 border border-purple-900 backdrop-blur-xl rounded-2xl p-6 text-center hover:scale-105 transition duration-300 shadow-lg shadow-purple-900/20"
              >
                <h3 className="text-lg font-semibold text-purple-300">
                  {skill}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Achievements
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/30 to-black border border-purple-800 rounded-3xl p-8 backdrop-blur-lg hover:-translate-y-2 transition duration-300"
              >
                <div className="text-5xl mb-5">🏆</div>
                <p className="text-gray-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured <span className="text-purple-500">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="relative overflow-hidden bg-white/5 border border-purple-900 rounded-3xl p-8 backdrop-blur-xl hover:scale-[1.02] transition duration-300 shadow-xl shadow-purple-900/20"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/10 blur-3xl rounded-full" />

                <h3 className="text-2xl font-bold mb-5 text-purple-300 relative z-10">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed relative z-10">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Internship
          </h2>

          <div className="bg-white/5 border border-purple-900 rounded-3xl p-8 backdrop-blur-xl shadow-xl shadow-purple-900/20">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">
              HG GROUPS
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Conducted data analysis to generate actionable insights, support
              business strategies, and enhance analytical workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14">
            Education
          </h2>

          <div className="bg-gradient-to-r from-purple-900/20 to-black border border-purple-900 rounded-3xl p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-bold text-purple-300 mb-3">
              ITM University
            </h3>

            <p className="text-gray-300 mb-2">
              B.Tech - Computer Science & Engineering
            </p>

            <p className="text-gray-400">Percentage : 88.21 / 100</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            Let’s <span className="text-purple-500">Connect</span>
          </h2>

          <p className="text-gray-400 mb-10 text-lg">
            Open to opportunities in AI/ML, Data Science, and Web Development.
          </p>

          <div className="flex flex-col gap-4 items-center text-lg text-gray-300">
            <p>📧 vanshikapurohit18@gmail.com</p>
            <p>📞 7067881040</p>
            <p>📍 Gwalior, Madhya Pradesh</p>
          </div>
        </div>
      </section>
    </div>
  );
}
