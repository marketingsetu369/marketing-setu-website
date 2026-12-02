import type { Metadata } from "next";
import VendorsView from "@/views/vendors-page/VendorsView";

export const metadata: Metadata = {
  title: "Vendors Directory | MarketingSetu",
  description:
    "Discover verified local vendors across India — makeup artists, florists, boutiques, photographers, and caterers. Visit their digital storefronts directly.",
};

export default function VendorsPage() {
  return <VendorsView />;
}
