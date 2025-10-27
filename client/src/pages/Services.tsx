import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Check } from "lucide-react";
import floralImage from "@assets/generated_images/Elegant_floral_arrangement_closeup_39231494.png";
import interiorImage from "@assets/generated_images/Corporate_interior_plant_installation_0c7004b7.png";
import exteriorImage from "@assets/generated_images/Modern_exterior_landscape_design_037fdab8.png";
import maintenanceImage from "@assets/generated_images/Residential_garden_maintenance_service_5e4579a3.png";
import heroImage from "@assets/generated_images/NYC_rooftop_garden_hero_1229e62e.png";

export default function Services() {
  const services = [
    {
      title: "Floral Arrangements",
      description:
        "Elevate any occasion with our bespoke floral designs. From intimate dinner parties to grand corporate events, we create stunning arrangements that capture your vision and leave a lasting impression.",
      image: floralImage,
      features: [
        "Custom event florals",
        "Corporate installations",
        "Weekly flower delivery",
        "Wedding and special occasions",
        "Seasonal arrangements",
        "Boutique floral design",
      ],
    },
    {
      title: "Interior Plant Design",
      description:
        "Transform indoor environments with carefully curated plant installations. We specialize in living walls, atrium gardens, and office greenery that improve air quality and create inspiring spaces.",
      image: interiorImage,
      features: [
        "Living green walls",
        "Office plant installations",
        "Atrium and lobby design",
        "Container gardens",
        "Plant selection consulting",
        "Biophilic design integration",
      ],
    },
    {
      title: "Exterior Landscape Design",
      description:
        "Create stunning outdoor spaces that enhance your property's beauty and value. Our landscape architects design sustainable, low-maintenance gardens tailored to NYC's unique urban environment.",
      image: exteriorImage,
      features: [
        "Rooftop gardens",
        "Terrace and balcony design",
        "Native plant landscapes",
        "Hardscape installation",
        "Outdoor lighting design",
        "Seasonal garden planning",
      ],
    },
    {
      title: "Maintenance Programs",
      description:
        "Keep your landscape thriving year-round with our comprehensive maintenance services. Our expert team provides everything from seasonal cleanups to weekly care visits.",
      image: maintenanceImage,
      features: [
        "Weekly maintenance visits",
        "Seasonal cleanups",
        "Pruning and trimming",
        "Fertilization programs",
        "Pest and disease management",
        "Winter protection services",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="font-serif text-5xl sm:text-6xl font-light text-white mb-4"
            data-testid="text-services-title"
          >
            Our Services
          </h1>
          <p className="text-lg text-white/90 font-light">
            Comprehensive landscaping and floral design solutions
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              data-testid={`section-service-${index}`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <h2 className="font-serif text-4xl font-light text-foreground mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-3"
                      data-testid={`feature-${index}-${featureIndex}`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="p-1 rounded-full bg-primary/10">
                          <Check className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <p className="text-muted-foreground">{feature}</p>
                    </div>
                  ))}
                </div>

                <Link href="/contact">
                  <Button data-testid={`button-request-quote-${index}`}>
                    Request Quote
                  </Button>
                </Link>
              </div>

              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto"
                    data-testid={`img-service-${index}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
        <div className="max-w-4xl mx-auto">
          <Card className="border-primary/20">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-4">
                Custom Solutions for Your Unique Space
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Every project is unique. Let's discuss how we can create a
                tailored solution that brings your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" data-testid="button-schedule-consultation">
                    Schedule Consultation
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button size="lg" variant="outline" data-testid="button-view-work">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
