import HowItWorks from "@/components/sections/HowItWorks";
import FranchiseBenefits from "@/components/sections/FranchiseBenefits";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-6 bg-slate-950 text-white">
        <h1 className="text-5xl md:text-7xl font-bold">
          Build Your Business
          <span className="text-blue-500"> With Us.</span>
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl">
          Join SBS Technologies and become part of
          our growing franchise network.
        </p>

        <button className="mt-8 px-8 py-4 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700">
          Explore Franchise
        </button>
    
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white text-slate-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-blue-600 font-bold uppercase tracking-widest">
              About SBS Technologies
            </p>

            <h2 className="text-4xl font-bold mt-4">
              Empowering Businesses Through Technology
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              SBS Technologies is an IT and digital solutions company
              focused on delivering technology services and business
              opportunities through its franchise network.
            </p>

            <button className="mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg">
              Learn More
            </button>
          </div>

          <div className="bg-slate-950 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold text-yellow-400">
              SBS Technologies
            </h3>
            <p className="mt-5 text-gray-300">
              Innovation • Technology • Growth
            </p>
            <div className="mt-10 grid grid-cols-2 gap-5">
              <div className="bg-slate-800 p-5 rounded-xl">
                <h4 className="text-2xl font-bold">IT</h4>
                <p className="text-gray-400">Solutions</p>
              </div>
              <div className="bg-slate-800 p-5 rounded-xl">
                <h4 className="text-2xl font-bold">Digital</h4>
                <p className="text-gray-400">Services</p>
              </div>
            </div>
          </div>

        </div>
     
      </section>

      {/* Franchise Opportunities */}
      <section id="franchise" className="py-24 px-6 bg-slate-100 text-slate-900">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <p className="text-blue-600 font-bold tracking-widest uppercase">
              Grow With SBS
            </p>
            <h2 className="text-4xl font-bold mt-4">
              Franchise Opportunities
            </h2>
            <p className="text-gray-600 mt-5">
              Choose your business opportunity and grow with us.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-4xl mb-6">💻</div>
              <h3 className="text-2xl font-bold">IT Training Centre</h3>
              <p className="text-gray-600 mt-4 leading-7">
                Build a computer training centre offering
                IT education and skill development.
              </p>
              <button className="mt-7 text-blue-600 font-bold">
                Explore More →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-4xl mb-6">🌐</div>
              <h3 className="text-2xl font-bold">Digital Services</h3>
              <p className="text-gray-600 mt-4 leading-7">
                Provide digital solutions and technology
                services to customers.
              </p>
              <button className="mt-7 text-blue-600 font-bold">
                Explore More →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 transition">
              <div className="text-4xl mb-6">🏢</div>
              <h3 className="text-2xl font-bold">Business Franchise</h3>
              <p className="text-gray-600 mt-4 leading-7">
                Start your own business with the SBS
                Technologies franchise network.
              </p>
              <button className="mt-7 text-blue-600 font-bold">
                Explore More →
              </button>
            </div>

          </div>
        </div>
      </section>
      <section id="services" className="py-24 px-6 bg-white">
  <div className="max-w-7xl mx-auto text-center">
    <p className="text-blue-600 font-semibold tracking-widest">
      WHAT WE OFFER
    </p>

    <h2 className="text-4xl font-bold text-slate-900 mt-4">
      Our Services
    </h2>

    <p className="text-gray-500 mt-4">
      Explore our professional IT and digital solutions.
    </p>

    <div className="grid md:grid-cols-3 gap-8 mt-12">
      {[
        ["💻", "Software Development", "Custom software and web application solutions."],
        ["🌐", "Digital Marketing", "Online branding and business growth services."],
        ["🎓", "IT Training", "Professional computer training and skill development."]
      ].map(([icon, title, description]) => (
        <div key={title} className="p-8 rounded-2xl shadow-lg border">
          <div className="text-5xl">{icon}</div>
          <h3 className="text-xl font-bold mt-5">{title}</h3>
          <p className="text-gray-500 mt-3">{description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
<WhyChooseUs />
<FranchiseBenefits />
<HowItWorks />
    </main>


  );
}
