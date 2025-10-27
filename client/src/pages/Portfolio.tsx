import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import heroImage from "@assets/generated_images/NYC_rooftop_garden_hero_1229e62e.png";
import floralImage from "@assets/generated_images/Elegant_floral_arrangement_closeup_39231494.png";
import interiorImage from "@assets/generated_images/Corporate_interior_plant_installation_0c7004b7.png";
import maintenanceImage from "@assets/generated_images/Residential_garden_maintenance_service_5e4579a3.png";
import exteriorImage from "@assets/generated_images/Modern_exterior_landscape_design_037fdab8.png";
import hotelImage from "@assets/generated_images/Luxury_hotel_floral_installation_029d10e0.png";
import brownstoneImage from "@assets/generated_images/NYC_brownstone_garden_project_ce65c6e8.png";
import terraceImage from "@assets/generated_images/Corporate_terrace_garden_NYC_caf6ce32.png";
import weddingImage from "@assets/generated_images/Wedding_floral_design_event_fa213f1c.png";

export default function Portfolio() {
  const [filter, setFilter] = useState<string>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    category: string;
  } | null>(null);

  const categories = [
    "All",
    "Residential",
    "Corporate",
    "Hospitality",
    "Floral",
  ];

  const projects = [
    {
      title: "Luxury Rooftop Garden",
      category: "Residential",
      image: heroImage,
      description: "Modern rooftop oasis with stunning Manhattan views",
    },
    {
      title: "Boutique Floral Design",
      category: "Floral",
      image: floralImage,
      description: "Elegant arrangements for upscale events",
    },
    {
      title: "Corporate Office Installation",
      category: "Corporate",
      image: interiorImage,
      description: "Biophilic design for modern workspace",
    },
    {
      title: "Residential Garden Care",
      category: "Residential",
      image: maintenanceImage,
      description: "Year-round maintenance and seasonal updates",
    },
    {
      title: "Contemporary Landscape",
      category: "Residential",
      image: exteriorImage,
      description: "Sustainable native plant design",
    },
    {
      title: "Hotel Lobby Transformation",
      category: "Hospitality",
      image: hotelImage,
      description: "Grand floral installations for luxury hotels",
    },
    {
      title: "Historic Brownstone Garden",
      category: "Residential",
      image: brownstoneImage,
      description: "Charming urban garden restoration",
    },
    {
      title: "Corporate Terrace Design",
      category: "Corporate",
      image: terraceImage,
      description: "Outdoor meeting space with native plantings",
    },
    {
      title: "Wedding Floral Arrangements",
      category: "Floral",
      image: weddingImage,
      description: "Romantic ceremony florals and decor",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1
              className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-4"
              data-testid="text-portfolio-title"
            >
              Our Portfolio
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of transformative landscape and floral
              designs across New York City
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer hover-elevate transition-all duration-300"
                onClick={() =>
                  setLightboxImage({
                    src: project.image,
                    title: project.title,
                    category: project.category,
                  })
                }
                data-testid={`card-project-${index}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-project-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <Badge
                    variant="secondary"
                    className="w-fit mb-2 bg-white/20 backdrop-blur-sm border-white/30 text-white"
                  >
                    {project.category}
                  </Badge>
                  <h3 className="font-serif text-xl font-light text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/80">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          data-testid="lightbox"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-sm hover-elevate active-elevate-2 text-white"
            data-testid="button-close-lightbox"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="w-full h-auto rounded-lg"
              data-testid="img-lightbox"
            />
            <div className="mt-6 text-center">
              <Badge variant="secondary" className="mb-2">
                {lightboxImage.category}
              </Badge>
              <h3 className="font-serif text-2xl font-light text-white">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
