import HeroSlider from "@/components/home/HeroSlider";
import StorySection from "@/components/home/StorySection";
import PricingTable from "@/components/home/PricingTable";
import GroupTraining from "@/components/home/GroupTraining";
import ScheduleSection from "@/components/home/ScheduleSection";
import FAQSection from "@/components/home/FAQSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import CTASection from "@/components/common/CTASection";
import PageTransition from "@/components/common/PageTransition";

const homeFAQs = [
  {
    question: "Apakah pemula bisa langsung ikut program Heavy Weight?",
    answer: "Tidak disarankan. Kami memiliki jalur 'Foundation' khusus pemula untuk memperbaiki postur dan teknik dasar sebelum masuk ke angkatan berat. Keamanan adalah prioritas no. 1 di MindFit."
  },
  {
    question: "Berapa lama validitas paket session?",
    answer: "Paket session berlaku 30 - 45 hari tergantung jenis paket. Kami sengaja memberikan batas waktu agar Anda disiplin dan rutin latihan, karena hasil hanya datang dari konsistensi."
  },
  {
    question: "Apakah ada program khusus wanita?",
    answer: "Tentu! Kami memiliki program 'Women Strength' yang fokus pada toning, glute building, dan core strength tanpa membuat badan terlihat 'bulky' berlebihan."
  },
  {
    question: "Apakah bisa refund jika berhenti di tengah jalan?",
    answer: "Membership tidak dapat diuangkan kembali (non-refundable), namun dapat dipindahtangankan ke teman atau keluarga dengan biaya administrasi kecil. Ini adalah komitmen bersama."
  },
  {
    question: "Apakah MindFit menyediakan meal plan?",
    answer: "Ya, untuk paket 'Transformation' dan 'Nutritionist', meal plan sudah termasuk. Untuk membership gym reguler, kami hanya memberikan panduan nutrisi umum (General Guideline)."
  }
];

export default function Home() {
  return (
    <PageTransition>
      <HeroSlider />
      <StorySection />
      <PricingTable />
      <GroupTraining />
      <ScheduleSection />
      <FAQSection items={homeFAQs} />
      <CTASection />
    </PageTransition>
  );
}
