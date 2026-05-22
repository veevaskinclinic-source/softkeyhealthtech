import { useState } from 'react';
import {
  Menu,
  X,
  Shield,
  Activity,
  Database,
  Brain,
  Stethoscope,
  Building2,
  Phone,
  Mail,
  Globe,
  CheckCircle2,
  ArrowRight,
  Cloud,
  Lock,
  BarChart3,
  Users,
} from 'lucide-react';

export default function SoftkeyHealthtechWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    {
      name: 'AskClinic.health',
      title: 'Digital Healthcare & EMR Ecosystem',
      description:
        'AskClinic.health is a smart healthcare management platform designed for clinics, hospitals, and healthcare institutions with EMR, appointment management, telemedicine, patient records, analytics, and ABHA-ready infrastructure.',
    },
    {
      name: 'PROKSY',
      title: 'AI-Powered Healthcare Intelligence Platform',
      description:
        'PROKSY is an intelligent healthcare assistant and workflow optimization platform designed to support healthcare professionals through AI-driven automation, patient data insights, smart coordination, and digital healthcare integration.',
    },
  ];

  const services = [
    {
      icon: <Building2 className="h-10 w-10 text-blue-600" />,
      title: 'Hospital Management System',
      description:
        'Complete digital ecosystem for hospitals with billing, appointments, pharmacy, diagnostics, and patient workflow management.',
    },
    {
      icon: <Database className="h-10 w-10 text-cyan-600" />,
      title: 'ABHA-Compliant EMR',
      description:
        'Secure electronic medical record platform with encrypted patient data management and cloud accessibility.',
    },
    {
      icon: <Brain className="h-10 w-10 text-indigo-600" />,
      title: 'AI Healthcare Solutions',
      description:
        'AI-enabled analytics, smart patient insights, and workflow optimization for healthcare institutions.',
    },
    {
      icon: <Stethoscope className="h-10 w-10 text-blue-500" />,
      title: 'Clinic & Telemedicine Platform',
      description:
        'Digital clinic solutions with teleconsultation, appointment scheduling, and patient engagement tools.',
    },
  ];

  const features = [
    'Secure cloud-based healthcare ecosystem',
    'ABHA-ready patient data architecture',
    'Encrypted medical data storage',
    'AI-driven healthcare analytics',
    'Custom healthcare software development',
    'Scalable solutions for hospitals & clinics',
    'Integrated telemedicine infrastructure',
    'Multi-device healthcare management system',
  ];

  const testimonials = [
    {
      name: 'Healthcare Institution',
      text: 'Softkey Healthtech helped streamline hospital workflows and improve digital healthcare management.',
    },
    {
      name: 'Multi-Speciality Clinic',
      text: 'Their EMR and appointment system simplified patient management and improved efficiency.',
    },
    {
      name: 'Medical Organization',
      text: 'Excellent healthcare technology platform with strong data security and scalable architecture.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-blue-700">
              Softkey Healthtech
            </h1>
            <p className="text-sm text-gray-500">
              Smart Digital Healthcare Infrastructure
            </p>
          </div>

          <nav className="hidden items-center gap-8 font-medium md:flex">
            <a href="#home" className="transition hover:text-blue-600">
              Home
            </a>
            <a href="#about" className="transition hover:text-blue-600">
              About
            </a>
            <a href="#services" className="transition hover:text-blue-600">
              Services
            </a>
            <a href="#solutions" className="transition hover:text-blue-600">
              Solutions
            </a>
            <a href="#contact" className="transition hover:text-blue-600">
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <button className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-xl transition hover:bg-blue-700">
              Request Demo
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border p-2 md:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t bg-white px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4 font-medium">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#solutions">Solutions</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-300 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-300 blur-3xl"></div>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2 md:items-center lg:py-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <Shield className="h-4 w-4" />
              Secure AI-Powered Healthcare Platform
            </div>

            <h2 className="text-5xl font-black leading-tight tracking-tight text-gray-900 lg:text-6xl">
              Revolutionizing Healthcare Through Intelligent Technology
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              Softkey Healthtech builds secure, scalable, and innovative healthcare software solutions for hospitals, clinics, diagnostic centers, and medical institutions across India.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-2xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-2xl transition hover:bg-blue-700">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </button>

              <button className="rounded-2xl border border-gray-300 px-7 py-4 font-semibold transition hover:border-blue-600 hover:text-blue-600">
                Explore Platform
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">AI</h3>
                <p className="text-sm text-gray-600">Healthcare Insights</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">ABHA</h3>
                <p className="text-sm text-gray-600">Ready Ecosystem</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">24/7</h3>
                <p className="text-sm text-gray-600">Cloud Access</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">Secure</h3>
                <p className="text-sm text-gray-600">Encrypted Data</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    Digital Healthcare Infrastructure
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-blue-700">
                    Smart EMR System
                  </h3>
                </div>

                <div className="rounded-3xl bg-blue-100 p-5">
                  <Database className="h-10 w-10 text-blue-700" />
                </div>
              </div>

              <p className="mt-6 leading-7 text-gray-600">
                Advanced healthcare management ecosystem with encrypted patient records, AI analytics, appointment systems, and hospital workflow integration.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] bg-gradient-to-br from-blue-600 to-cyan-600 p-7 text-white shadow-xl">
                <Cloud className="h-10 w-10" />
                <h4 className="mt-5 text-2xl font-bold">
                  Cloud-Based Platform
                </h4>
                <p className="mt-4 text-blue-50">
                  Accessible healthcare ecosystem from anywhere with scalable infrastructure.
                </p>
              </div>

              <div className="rounded-[2rem] border bg-white p-7 shadow-xl">
                <Lock className="h-10 w-10 text-blue-700" />
                <h4 className="mt-5 text-2xl font-bold">
                  Secure Data System
                </h4>
                <p className="mt-4 text-gray-600">
                  Advanced encryption and healthcare data protection aligned with modern standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              About Softkey Healthtech
            </div>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight">
              Empowering Healthcare with Smart Digital Transformation
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              Softkey Healthtech is focused on transforming healthcare infrastructure using innovative software platforms, secure patient data systems, and AI-driven healthcare intelligence.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              We help hospitals, clinics, diagnostic centers, and healthcare institutions modernize operations, improve efficiency, and deliver better patient experiences.
            </p>

            <div className="mt-10 grid gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-2xl bg-gray-50 p-4"
                >
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  <span className="font-medium text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[2rem] border bg-white p-8 shadow-xl">
              <BarChart3 className="h-12 w-12 text-blue-700" />
              <h3 className="mt-5 text-3xl font-bold">
                Intelligent Healthcare Analytics
              </h3>
              <p className="mt-5 leading-8 text-gray-600">
                AI-powered healthcare data analytics and reporting tools to improve clinical workflows and decision-making.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] bg-blue-700 p-7 text-white shadow-xl">
                <Users className="h-10 w-10" />
                <h4 className="mt-4 text-2xl font-bold">
                  Patient-Centric
                </h4>
                <p className="mt-3 text-blue-100">
                  Enhancing patient engagement and healthcare accessibility.
                </p>
              </div>

              <div className="rounded-[2rem] bg-cyan-600 p-7 text-white shadow-xl">
                <Activity className="h-10 w-10" />
                <h4 className="mt-4 text-2xl font-bold">
                  Workflow Automation
                </h4>
                <p className="mt-3 text-cyan-100">
                  Reducing operational burden through digital healthcare systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-gradient-to-br from-gray-50 to-blue-50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Our Services
            </div>

            <h2 className="mt-6 text-4xl font-black tracking-tight text-gray-900">
              Comprehensive Healthcare Technology Solutions
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Modern digital healthcare solutions designed to improve efficiency, security, and scalability for healthcare organizations.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[2rem] bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {service.icon}
                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-5 leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Our Products
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight text-gray-900">
            Innovative Healthcare Technology Platforms
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Softkey Healthtech is developing next-generation healthcare platforms focused on secure digital healthcare delivery, AI integration, and smart healthcare workflow management.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-[2rem] border bg-white shadow-2xl transition duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-r from-blue-700 to-cyan-600 p-8 text-white">
                <h3 className="text-4xl font-black tracking-tight">
                  {product.name}
                </h3>
                <p className="mt-3 text-lg font-medium text-blue-100">
                  {product.title}
                </p>
              </div>

              <div className="p-8">
                <p className="text-lg leading-8 text-gray-600">
                  {product.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <button className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700">
                    Learn More
                  </button>

                  <button className="rounded-2xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600">
                    Request Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Why Choose Us
          </div>

          <h2 className="mt-6 text-4xl font-black tracking-tight">
            Built for the Future of Healthcare
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="rounded-[2rem] border bg-white p-10 shadow-xl">
            <Shield className="h-14 w-14 text-blue-700" />
            <h3 className="mt-6 text-3xl font-bold">Healthcare Security</h3>
            <p className="mt-5 leading-8 text-gray-600">
              Enterprise-grade encryption and secure cloud infrastructure to protect sensitive healthcare data.
            </p>
          </div>

          <div className="rounded-[2rem] border bg-white p-10 shadow-xl">
            <Brain className="h-14 w-14 text-cyan-600" />
            <h3 className="mt-6 text-3xl font-bold">AI-Driven Innovation</h3>
            <p className="mt-5 leading-8 text-gray-600">
              Intelligent healthcare automation and analytics for smarter clinical operations.
            </p>
          </div>

          <div className="rounded-[2rem] border bg-white p-10 shadow-xl">
            <Cloud className="h-14 w-14 text-indigo-600" />
            <h3 className="mt-6 text-3xl font-bold">Scalable Ecosystem</h3>
            <p className="mt-5 leading-8 text-gray-600">
              Flexible digital healthcare infrastructure designed for clinics, hospitals, and institutions.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200">
              Testimonials
            </div>

            <h2 className="mt-6 text-4xl font-black tracking-tight">
              Trusted Healthcare Technology Partner
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <p className="leading-8 text-gray-300">“{testimonial.text}”</p>
                <div className="mt-6 text-lg font-bold text-white">
                  {testimonial.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-cyan-600 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-5xl font-black tracking-tight">
            Ready to Digitize Your Healthcare System?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-50">
            Partner with Softkey Healthtech to build a secure, intelligent, and scalable healthcare ecosystem.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <button className="rounded-2xl bg-white px-8 py-4 text-lg font-bold text-blue-700 shadow-2xl transition hover:bg-gray-100">
              Schedule Demo
            </button>

            <button className="rounded-2xl border border-white/40 px-8 py-4 text-lg font-bold transition hover:bg-white/10">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Contact Us
            </div>

            <h2 className="mt-6 text-4xl font-black tracking-tight">
              Let’s Build the Future of Healthcare Together
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Connect with Softkey Healthtech for digital healthcare transformation, custom healthcare software, and secure EMR infrastructure.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-blue-100 p-4">
                  <Mail className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-600">
                    contact@softkeyhealthtech.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-blue-100 p-4">
                  <Phone className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-600">+91-XXXXXXXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-blue-100 p-4">
                  <Globe className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-600">India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border bg-white p-10 shadow-2xl">
            <h3 className="text-3xl font-bold text-gray-900">
              Request a Consultation
            </h3>

            <form className="mt-8 space-y-6">
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Organization
                </label>
                <input
                  type="text"
                  placeholder="Hospital / Clinic / Institution"
                  className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell us about your healthcare technology requirements"
                  className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-blue-600"
                ></textarea>
              </div>

              <button className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-lg font-bold text-white shadow-xl transition hover:bg-blue-700">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 py-16 text-gray-400">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-black text-white">
              Softkey Healthtech
            </h3>
            <p className="mt-5 max-w-2xl leading-8 text-gray-400">
              Delivering intelligent, scalable, and secure healthcare technology solutions for modern healthcare infrastructure.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white">Solutions</h4>
            <ul className="mt-5 space-y-3">
              <li>Hospital Management</li>
              <li>EMR Platform</li>
              <li>AI Healthcare</li>
              <li>Telemedicine</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 px-6 pt-8 text-center text-sm text-gray-500">
          © 2026 Softkey Healthtech. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
