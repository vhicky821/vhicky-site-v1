import { Palette, Layers, Target, Globe } from 'lucide-react';

const services = [
  {
    icon: <Palette />,
    title: "Branding Design",
    description: "Logo design, brand identity, and visual guidelines"
  },
  {
    icon: <Layers />,
    title: "Social Media Design",
    description: "Engaging content for Instagram, Facebook, and other platforms"
  },
  {
    icon: <Target />,
    title: "Print Design",
    description: "Flyers, brochures, posters, and promotional materials"
  },
  {
    icon: <Globe />,
    title: "Digital Design",
    description: "Web graphics, banners, and digital advertisements"
  }
];

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="section-title">MY SERVICES</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;