import HeroSection from '@/components/hero-section';
import JobCategories from '@/components/job-categories';
import PaymentSection from '@/components/payment-section';
import TelegramButton from '@/components/telegram-button';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-background">
      <HeroSection />
      <JobCategories />
      <PaymentSection />
      <Footer />
      <TelegramButton />
    </main>
  );
}
