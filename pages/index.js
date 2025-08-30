import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <section className="text-center py-20 bg-gradient-to-r from-blue-900 to-blue-500 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold mb-4"
        >
          DataVision Tech Solutions
        </motion.h1>
        <p className="text-lg max-w-2xl mx-auto">
          Empowering Businesses with Data, Cloud & AI Solutions
        </p>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
        <p className="text-center max-w-3xl mx-auto text-lg">
          DataVision Tech Solutions is a technology consultancy and software development company
          specializing in Data Analytics, Cloud Transformation, Artificial Intelligence, Cybersecurity,
          IT Infrastructure, and E-Commerce platforms. Our mission is to help businesses harness the
          power of secure and intelligent technology for growth and efficiency.
        </p>
      </section>

      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Data Analytics & Business Intelligence",
              points: ["Dashboard development (Power BI, Tableau)", "Predictive analytics (Python, ML)", "Data cleaning & visualization"]
            },
            {
              title: "Cloud & Big Data Consulting",
              points: ["Hadoop ecosystem setup", "Cloud migration (AWS, Azure, GCP)", "Data warehouse solutions"]
            },
            {
              title: "Artificial Intelligence & Machine Learning",
              points: ["Predictive models for business insights", "IoT + ML integration", "Automation & optimization"]
            },
            {
              title: "Cybersecurity Solutions",
              points: ["Threat detection & prevention", "Data encryption & secure communication", "Risk assessment & compliance"]
            },
            {
              title: "Software & Application Development",
              points: ["Custom web & mobile applications", "Enterprise software solutions", "API & third-party system integration"]
            },
            {
              title: "E-Commerce Solutions",
              points: ["Shopify, WooCommerce, Magento development", "ERP/CRM integration", "Payment gateways, analytics & digital marketing"]
            }
          ].map((service, index) => (
            <div key={index} className="rounded-2xl shadow-md bg-white p-6">
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                {service.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
        <p className="mb-6 text-lg">
          Ready to discuss your project? Get in touch with us today.
        </p>
        <p className="mb-2 font-semibold">Email: info@datavisiontechsolutions.com</p>
        <p className="mb-6">Phone: +[Your Phone Number]</p>
      </section>

      <footer className="bg-blue-900 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} DataVision Tech Solutions. All rights reserved.</p>
      </footer>
    </div>
  );
}