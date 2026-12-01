import { Testimonial } from "../component/TestimonialCard";
import { TranslationDictionary } from "@/translation";

export function getTestimonialsData(t: TranslationDictionary): Testimonial[] {
  return [
    {
      stars: "★★★★★",
      text: t.testi_1_text || "MarketingSetu has helped me showcase my fashion designs professionally and connect with more customers. The digital presence and promotional tools have made it much easier to grow Designer Sanu.",
      initials: "SB",
      name: "Sanika Bondre",
      role: t.testi_1_role || "Owner, Designer Sanu",
      image: "/testimonials/sanika-bondre.png",
      url: "https://marketingsetu.com/designer-sanu"
    },
    {
      stars: "★★★★★",
      text: t.testi_2_text || "MarketingSetu makes it so easy to promote my beauty parlour and stay connected with customers. Our online visibility has improved, and we are getting more enquiries from local customers.",
      initials: "AA",
      name: "Amruta Agrawal",
      role: t.testi_2_role || "Owner, Amruta Beauty Parlour",
      image: "/testimonials/amruta-agrawal.png",
      url: "https://marketingsetu.com/amruta-makeover"
    },
    {
      stars: "★★★★★",
      text: t.testi_3_text || "MarketingSetu has made promoting our latest collections and floral arrangements much easier. Customers can quickly discover our offers and products, and we are getting better engagement from our local audience.",
      initials: "KB",
      name: "Kumod Bhujbal",
      role: t.testi_3_role || "Owner, Kumode Flower",
      image: "/testimonials/kumod-bhujbal.jpg",
      url: "https://marketingsetu.com/kumod-flowers"
    }
  ];
}

export const testimonialsData: Testimonial[] = getTestimonialsData({} as any);
