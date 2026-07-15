import { CartProvider } from "@/context/CartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import BrandStory from "@/components/BrandStory";
import StickerClub from "@/components/StickerClub";
import BuildYourBox from "@/components/BuildYourBox";
import Reviews from "@/components/Reviews";
import SocialGallery from "@/components/SocialGallery";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <CartProvider>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <ProductGrid />
        <BrandStory />
        <BuildYourBox />
        <StickerClub />
        <Reviews />
        <SocialGallery />
        <Newsletter />
      </main>
      <Footer />
    </CartProvider>
  );
}
