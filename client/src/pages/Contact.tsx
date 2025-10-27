import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactInquirySchema } from "@shared/schema";
import type { InsertContactInquiry } from "@shared/schema";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin } from "react-icons/si";
import heroImage from "@assets/generated_images/Contact_page_garden_background_76862337.png";

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContactInquiry>({
    resolver: zodResolver(insertContactInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      serviceInterest: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactInquiry) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="font-serif text-5xl sm:text-6xl font-light text-white mb-4"
            data-testid="text-contact-title"
          >
            Let's Create Together
          </h1>
          <p className="text-lg text-white/90 font-light">
            Get in touch to start your project
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-light text-foreground mb-6">
                Send Us a Message
              </h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we'll get back to you within 24
                hours. For urgent inquiries, please call or WhatsApp us
                directly.
              </p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your full name"
                            data-testid="input-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your.email@example.com"
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="(555) 123-4567"
                            data-testid="input-phone"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="serviceInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Interest *</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-service">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Floral Arrangements">
                              Floral Arrangements
                            </SelectItem>
                            <SelectItem value="Interior Plant Design">
                              Interior Plant Design
                            </SelectItem>
                            <SelectItem value="Exterior Landscape Design">
                              Exterior Landscape Design
                            </SelectItem>
                            <SelectItem value="Maintenance Programs">
                              Maintenance Programs
                            </SelectItem>
                            <SelectItem value="Consultation">
                              Consultation
                            </SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your project..."
                            className="min-h-32 resize-none"
                            data-testid="input-message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-light text-foreground mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <Card className="hover-elevate transition-all duration-300">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="p-3 rounded-md bg-primary/10">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          Phone
                        </h3>
                        <a
                          href="tel:+12125551234"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          data-testid="link-contact-phone"
                        >
                          (212) 555-1234
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate transition-all duration-300">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="p-3 rounded-md bg-primary/10">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          Email
                        </h3>
                        <a
                          href="mailto:hello@greencity.nyc"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          data-testid="link-contact-email"
                        >
                          hello@greencity.nyc
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate transition-all duration-300">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="p-3 rounded-md bg-primary/10">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          Location
                        </h3>
                        <p className="text-muted-foreground">
                          Serving all five boroughs
                          <br />
                          New York, NY
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate transition-all duration-300 bg-primary text-primary-foreground border-primary">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="p-3 rounded-md bg-primary-foreground/10">
                        <MessageCircle className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2">
                          Quick Response via WhatsApp
                        </h3>
                        <a
                          href="https://wa.me/12125551234"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            variant="secondary"
                            className="w-full"
                            data-testid="button-whatsapp"
                          >
                            Message on WhatsApp
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-instagram"
                    className="p-3 rounded-md hover-elevate active-elevate-2 bg-card border"
                    aria-label="Instagram"
                  >
                    <SiInstagram className="h-6 w-6 text-foreground" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-facebook"
                    className="p-3 rounded-md hover-elevate active-elevate-2 bg-card border"
                    aria-label="Facebook"
                  >
                    <SiFacebook className="h-6 w-6 text-foreground" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-contact-linkedin"
                    className="p-3 rounded-md hover-elevate active-elevate-2 bg-card border"
                    aria-label="LinkedIn"
                  >
                    <SiLinkedin className="h-6 w-6 text-foreground" />
                  </a>
                </div>
              </div>

              <div className="bg-accent/30 rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-2">
                  Office Hours
                </h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 4:00 PM</p>
                  <p>Sunday: By appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
