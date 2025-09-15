import { useState } from "react";
import { contactAPI } from "../utils/api";
import favicon from "../assets/favicon.svg"
import myImage from "../assets/image.png"

const Home = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [admissionOpen] = useState(true); // Simulate admin setting

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contactAPI.sendMessage(form);
      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", role: "", subject: "", message: "" });
      if (window.refreshContactMessages) window.refreshContactMessages();
    } catch {
      setStatus("Failed to send message.");
    }
  };

  return (
    <div className="w-full">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-700 text-white shadow py-4 px-6 flex  items-center justify-between">
        <div className="flex items-center space-x-3">
          <img src={favicon} alt="School Logo" className="h-10 w-10 rounded-full" />
          <span className="text-xl font-bold text-white-700">EduManage School</span>
        </div>
        <div className="flex items-center space-x-6">
          <a href="#" className="text-white font-medium hover:underline">Home</a>
          <a href="#about" className="text-white font-medium hover:underline">About</a>
          <a href="#admissions" className="text-white font-medium hover:underline">Admissions</a>
          <a href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">Login</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center">
          <div className="flex-1 text-center md:text-left">
            <h1
              className="text-4xl md:text-6xl font-bold leading-tight mb-6"
            >
              Empowering Education for a Brighter Future
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-200">
              Join our academic community and unlock opportunities with modern
              learning, skilled faculty, and a student-first approach.
            </p>
            <a
              href="#programs"
              className="inline-block px-6 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-xl shadow-md hover:bg-yellow-500 transition"
            >
              Explore Programs →
            </a>
          </div>
          <div
            className="flex-1 mt-12 md:mt-0"
          >
            <img
              src={myImage}
              alt="Students learning"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-4xl font-bold text-blue-700 mb-4">🎓</div>
            <h3 className="font-semibold text-lg mb-2">Quality Education</h3>
            <p className="text-gray-600">
              Learn with highly qualified instructors using modern teaching
              methods.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-4xl font-bold text-blue-700 mb-4">👥</div>
            <h3 className="font-semibold text-lg mb-2">Vibrant Community</h3>
            <p className="text-gray-600">
              Connect with peers, mentors, and alumni in a supportive
              environment.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <div className="text-4xl font-bold text-blue-700 mb-4">📚</div>
            <h3 className="font-semibold text-lg mb-2">Diverse Programs</h3>
            <p className="text-gray-600">
              Choose from a wide range of academic programs tailored to your
              career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Programs</h2>
          <p className="text-gray-600 mb-12">
            We offer comprehensive programs designed to prepare you for success.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {["Science & Tech", "Business Studies", "Arts & Humanities"].map(
              (program, idx) => (
                <div
                  key={idx}
                  className="p-8 border rounded-2xl shadow hover:shadow-lg transition"
                >
                  <h3 className="font-semibold text-xl mb-3">{program}</h3>
                  <p className="text-gray-600">
                    Explore courses and build knowledge with our tailored
                    curriculum.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Campus"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-bold mb-6">About Us</h2>
            <p className="text-gray-700 mb-4">
              Our institution is committed to shaping leaders of tomorrow by
              combining academic excellence with practical skills.
            </p>
            <p className="text-gray-700">
              We foster innovation, creativity, and inclusiveness to prepare our
              students for a rapidly changing world.
            </p>
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section className="py-16 max-w-3xl mx-auto px-6">
        {admissionOpen ? (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold text-yellow-700 mb-2">
              Admissions Open!
            </h2>
            <p className="text-gray-700 mb-4">
              We are now accepting applications for the new academic year. Apply
              now to join our vibrant learning community!
            </p>
            <a
              href="/login"
              className="inline-block px-6 py-2 bg-yellow-500 text-white rounded font-medium hover:bg-yellow-600"
            >
              Apply Now
            </a>
          </div>
        ) : (
          <div className="bg-gray-100 p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              Admissions Closed
            </h2>
            <p className="text-gray-600">
              Admissions for this academic year are currently closed. Please
              check back later or contact us for more information.
            </p>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6 text-blue-600">
            Contact Us
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Role
                </label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select role</option>
                  <option value="student">Student</option>
                  <option value="parent">Parent</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Subject"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type your message..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
          {status && (
            <div className="text-green-600 font-medium mt-2">{status}</div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-800 py-16 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Start Your Journey?
        </h2>
        <p className="mb-6">
          Apply now and take the first step toward a successful future.
        </p>
        <a
          href="#"
          className="px-8 py-3 bg-yellow-400 text-blue-900 rounded-xl font-semibold shadow-md hover:bg-yellow-500 transition"
        >
          Apply Now
        </a>
      </section>
    </div>
  );
};

export default Home;
