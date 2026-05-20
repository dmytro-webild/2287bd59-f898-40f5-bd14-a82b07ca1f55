"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "О компании",
          id: "about",
        },
        {
          name: "Услуги",
          id: "features",
        },
        {
          name: "Отзывы",
          id: "testimonials",
        },
        {
          name: "Контакты",
          id: "contact",
        },
      ]}
      brandName="Техносервис"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Техносервис: Ваш надежный партнер в IT-инфраструктуре"
      description="Мы обеспечиваем комплексную поддержку, проектирование и масштабирование IT-систем для бизнеса любого уровня. Надежность, профессионализм и инновации в каждом решении."
      buttons={[
        {
          text: "Узнать больше",
          href: "#about",
        },
        {
          text: "Связаться с нами",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-digital-waves-background-with-flowing-particles_1048-18665.jpg",
          imageAlt: "software code backend ui",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139372.jpg",
          imageAlt: "cloud infrastructure tech",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/corporate-employee-works-computer-solve-finance-tasks-meeting-objectives-coming-up-with_482257-133471.jpg",
          imageAlt: "software engineers team",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-concept-digital-art_23-2151637778.jpg",
          imageAlt: "cybersecurity shield digital",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-background-with-flowing-dots_1048-6618.jpg",
          imageAlt: "big data nodes tech",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-lights-particles-wallpaper_1017-2768.jpg",
          imageAlt: "ai network visualization",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Инновации для бизнеса"
      description="Техносервис предлагает передовые решения в области системного администрирования, облачных технологий и кибербезопасности. Мы фокусируемся на оптимизации бизнес-процессов, обеспечивая бесперебойную работу вашей IT-инфраструктуры."
      bulletPoints={[
        {
          title: "Квалифицированные специалисты",
          description: "Сертифицированные инженеры с 10-летним опытом.",
        },
        {
          title: "Безопасность данных",
          description: "Современные протоколы защиты вашей информации.",
        },
        {
          title: "Круглосуточная поддержка",
          description: "Оперативное реагирование на любые инциденты 24/7.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/working-wall_1098-13458.jpg"
      imageAlt="modern office tech setup"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Серверное обслуживание",
          description: "Полный цикл настройки и мониторинга серверов.",
          imageSrc: "http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301553.jpg",
          imageAlt: "software code backend ui",
        },
        {
          title: "Облачные решения",
          description: "Масштабирование и оптимизация облачных ресурсов.",
          imageSrc: "http://img.b2bpic.net/free-photo/artificial-intelligence-technology-simulating-human-brain-used-by-engineer_482257-122157.jpg",
          imageAlt: "cloud infrastructure tech",
        },
        {
          title: "Кибербезопасность",
          description: "Защита от угроз и предотвращение утечек данных.",
          imageSrc: "http://img.b2bpic.net/free-photo/businesspeople-are-their-business-trip_53876-94578.jpg",
          imageAlt: "cybersecurity shield digital",
        },
      ]}
      title="Наши услуги"
      description="Полный спектр IT-услуг для повышения эффективности вашего предприятия."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Наши достижения"
      tag="Цифры говорят сами за себя"
      metrics={[
        {
          id: "m1",
          value: "150+",
          description: "Успешных проектов",
        },
        {
          id: "m2",
          value: "99.9%",
          description: "Аптайм систем",
        },
        {
          id: "m3",
          value: "50+",
          description: "Постоянных партнеров",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Отличное качество",
          quote: "Техносервис решил все наши проблемы с сетью за один день.",
          name: "Алексей Иванов",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-entrepreneur-reading-email-laptop-office_637285-6325.jpg",
          imageAlt: "business person portrait",
        },
        {
          id: "2",
          title: "Профессионалы своего дела",
          quote: "Рекомендую за надежность и отличный подход к клиентам.",
          name: "Елена Петрова",
          role: "CTO",
          imageSrc: "http://img.b2bpic.net/free-photo/strategy-solution-planning-business-success-target-concept_53876-123875.jpg",
          imageAlt: "business executive portrait",
        },
        {
          id: "3",
          title: "Лучший сервис",
          quote: "Поддержка работает моментально и эффективно.",
          name: "Игорь Сидоров",
          role: "Менеджер",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1651.jpg",
          imageAlt: "it manager portrait",
        },
        {
          id: "4",
          title: "Высокие стандарты",
          quote: "Наш бизнес стал работать гораздо стабильнее с ними.",
          name: "Марина Смирнова",
          role: "Директор",
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-women-leaders-business-meeting-brainstorming-marketing-strategies_482257-123626.jpg",
          imageAlt: "business woman professional",
        },
        {
          id: "5",
          title: "Быстро и качественно",
          quote: "Техносервис — лидеры в своей нише IT обслуживания.",
          name: "Дмитрий Кузнецов",
          role: "Руководитель",
          imageSrc: "http://img.b2bpic.net/free-photo/skilled-businessman-his-office-desk-working-report-writing_482257-107893.jpg",
          imageAlt: "start-up founder portrait",
        },
      ]}
      title="Что о нас говорят"
      description="Доверие клиентов — главный показатель нашей работы."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Как начать работу?",
          content: "Свяжитесь с нами через форму, и мы проведем бесплатный аудит.",
        },
        {
          id: "q2",
          title: "Какие сроки внедрения?",
          content: "Сроки зависят от масштаба задачи, обычно от 3 до 10 дней.",
        },
        {
          id: "q3",
          title: "Есть ли поддержка после проекта?",
          content: "Да, мы предоставляем полное техническое сопровождение.",
        },
      ]}
      sideTitle="Частые вопросы"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Связаться с нами"
      description="Заполните форму, и мы перезвоним вам в ближайшее время."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Ваше имя",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Ваше сообщение",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/data-center-it-expert-texting-smartphone-taking-break_482257-124153.jpg"
      imageAlt="tech support contact"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Техносервис"
      leftLink={{
        text: "Политика конфиденциальности",
        href: "#",
      }}
      rightLink={{
        text: "Все права защищены",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
