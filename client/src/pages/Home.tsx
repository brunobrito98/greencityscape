import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Sprout, Users, Heart } from "lucide-react";
import heroImage from "@assets/generated_images/NYC_rooftop_garden_hero_1229e62e.png";
import floralImage from "@assets/generated_images/Elegant_floral_arrangement_closeup_39231494.png";
import interiorImage from "@assets/generated_images/Corporate_interior_plant_installation_0c7004b7.png";
import maintenanceImage from "@assets/generated_images/Residential_garden_maintenance_service_5e4579a3.png";
import exteriorImage from "@assets/generated_images/Modern_exterior_landscape_design_037fdab8.png";
import hotelImage from "@assets/generated_images/Luxury_hotel_floral_installation_029d10e0.png";
import brownstoneImage from "@assets/generated_images/NYC_brownstone_garden_project_ce65c6e8.png";
import terraceImage from "@assets/generated_images/Corporate_terrace_garden_NYC_caf6ce32.png";

export default function Home() {
  const services = [
    {
      title: "Floral Arrangements",
      description:
        "Elegant custom floral designs for events, corporate spaces, and special occasions.",
      image: floralImage,
      icon: Leaf,
    },
    {
      title: "Interior Design",
      description:
        "Transform indoor spaces with carefully curated plant installations and living walls.",
      image: interiorImage,
      icon: Sprout,
    },
    {
      title: "Maintenance Programs",
      description:
        "Comprehensive care plans to keep your landscape thriving year-round.",
      image: maintenanceImage,
      icon: Heart,
    },
  ];

  const portfolioHighlights = [
    {
      title: "Luxury Hotel Lobby",
      category: "Hospitality",
      image: hotelImage,
    },
    {
      title: "NYC Brownstone Garden",
      category: "Residential",
      image: brownstoneImage,
    },
    {
      title: "Corporate Terrace",
      category: "Corporate",
      image: terraceImage,
    },
    {
      title: "Modern Landscape",
      category: "Exterior Design",
      image: exteriorImage,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6"
            data-testid="text-hero-title"
          >
            Nature-Inspired Design for Modern Living
          </h1>
          <p
            className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto font-light"
            data-testid="text-hero-subtitle"
          >
            Premium landscaping and floral design services across New York City
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio">
              <Button
                size="lg"
                variant="default"
                className="text-base px-8"
                data-testid="button-view-portfolio"
              >
                View Our Work
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6">
              Bringing Nature to the Heart of NYC
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              For over two decades, GreenCity has been transforming urban
              spaces into natural sanctuaries. As a family-owned business, we
              bring passion, expertise, and attention to detail to every
              project.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From intimate residential gardens to grand corporate landscapes,
              we create environments that inspire, refresh, and endure.
            </p>
            <Link href="/about">
              <Button variant="outline" data-testid="button-learn-more">
                Learn More About Us
              </Button>
            </Link>
          </div>
          <div className="relative">
            <img
              src={floralImage}
              alt="Elegant floral arrangement"
              className="rounded-lg shadow-lg w-full h-auto"
              data-testid="img-about-preview"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive landscaping and floral design solutions tailored to
              your unique vision
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover-elevate transition-all duration-300"
                data-testid={`card-service-${index}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-service-${index}`}
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-serif text-2xl font-light text-foreground">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <Link href="/services">
                    <Button variant="ghost" size="sm" data-testid={`button-service-${index}`}>
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" data-testid="button-all-services">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of transformative landscape and floral
              designs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {portfolioHighlights.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] hover-elevate transition-all duration-300"
                data-testid={`card-portfolio-${index}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-portfolio-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <p className="text-sm font-medium text-white/80 mb-1">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl font-light">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button size="lg" variant="outline" data-testid="button-view-gallery">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-light mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss how we can bring your vision to life with our expert
            landscaping and floral design services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-base px-8"
                data-testid="button-cta-contact"
              >
                Schedule Consultation
              </Button>
            </Link>
            <a
              href="https://wa.me/12125551234"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-cta-whatsapp"
              >
                WhatsApp Us Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
