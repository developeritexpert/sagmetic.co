import { TestimonialsSection } from "@/components/services/extra-sections";
import type { TestimonialsSectionData } from "@/components/services/service-page.types";

const data: TestimonialsSectionData = {
  eyebrow: "WHAT OUR CLIENTS SAY",
  heading: "Fast, responsive, and always on.",
  items: [
    {
      quote:
        "Killer front-end design, great responsiveness to my specific requests on the project. Couldn't ask for more.",
      author: "Manny Arce",
      company: "Florida Personal Injury Attorney",
      imageSrc: "/test/ai-human-2.webp",
    },
    {
      quote:
        "You guys rock! Seriously, the speed, quality and affordability of your services is hands-down the best we have ever dealt with. We will be coming back again and again.",
      author: "Marnie Woodson",
      company: "NGU Sports Lighting",
      imageSrc: "/test/ai-human-1.webp",
    },
    {
      quote:
        "I really appreciate how quickly the dev team responds to and completes the requested tasks for our projects. Communication matters greatly to us and they are 'always on.'",
      author: "Douglas Massi",
      company: "United Final Expense Services",
      imageSrc: "/test/ai-human-3.jpeg",
    },
  ],
};

export function WebTestimonialsSection() {
  return <TestimonialsSection data={data} />;
}
