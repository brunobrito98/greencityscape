import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Leaf, Award } from "lucide-react";
import teamImage from "@assets/generated_images/GreenCity_professional_team_photo_8f83c7cc.png";
import heroImage from "@assets/generated_images/Corporate_terrace_garden_NYC_caf6ce32.png";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion for Nature",
      description:
        "We believe in the transformative power of nature and bring that passion to every project we undertake.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Your vision guides our work. We listen, collaborate, and deliver personalized solutions that exceed expectations.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We prioritize eco-friendly practices and native plantings to create beautiful, sustainable landscapes.",
    },
    {
      icon: Award,
      title: "Expert Craftsmanship",
      description:
        "Our team combines horticultural expertise with artistic vision to create enduring landscapes.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="font-serif text-5xl sm:text-6xl font-light text-white mb-4"
            data-testid="text-about-title"
          >
            Our Story
          </h1>
          <p className="text-lg text-white/90 font-light">
            Family-owned excellence in landscaping since 2003
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-4xl font-light text-foreground mb-6 text-center">
              A Family Legacy Rooted in Green
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              GreenCity was founded in 2003 by the Martinez family, who brought
              their passion for horticulture and design from their native
              Colombia to the bustling streets of New York City. What started
              as a small floral shop in Manhattan has blossomed into one of
              NYC's most trusted names in landscaping and plant design.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Today, we're proud to serve residential, corporate, and
              hospitality clients across all five boroughs. Our team of expert
              designers, horticulturists, and landscape architects works
              together to transform urban spaces into natural sanctuaries that
              inspire and rejuvenate.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At GreenCity, we believe that every space—no matter how small—has
              the potential to become an oasis. Whether we're designing a
              rooftop garden, installing a living wall, or creating a bespoke
              floral arrangement, we approach each project with the same
              dedication to quality, sustainability, and beauty.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover-elevate transition-all duration-300"
                data-testid={`card-value-${index}`}
              >
                <CardContent className="p-6">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-light text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate professionals dedicated to bringing nature to urban
              spaces
            </p>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src={teamImage}
              alt="GreenCity team"
              className="w-full h-auto"
              data-testid="img-team"
            />
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                Maria Martinez
              </h3>
              <p className="text-primary font-medium mb-2">Founder & Lead Designer</p>
              <p className="text-sm text-muted-foreground">
                With over 25 years of experience, Maria brings her vision of
                natural beauty to every project.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                Carlos Martinez
              </h3>
              <p className="text-primary font-medium mb-2">Master Horticulturist</p>
              <p className="text-sm text-muted-foreground">
                Carlos ensures every plant thrives with expert care and
                sustainable practices.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-2xl font-light text-foreground mb-2">
                Sofia Chen
              </h3>
              <p className="text-primary font-medium mb-2">Landscape Architect</p>
              <p className="text-sm text-muted-foreground">
                Sofia transforms outdoor spaces with innovative design and
                attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
