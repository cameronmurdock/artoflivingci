import Image from "next/image";
import Link from "next/link";
import { Testimonials } from "@/components/testimonials";

import { imagePath } from "@/lib/paths";

const DESCRIPTION_PARAGRAPHS = [
  "We gather to move, to listen with our bodies, and to meet uncertainty with curiosity and care.",
  "Contact Improvisation is our language — a practice of presence, collaboration, and the quiet courage of leaning on one another.",
  "Art of Living CI is a space to play, explore, and be fully seen. Every gathering is held with intention, warmth, and a deep commitment to community.",
  "Come dance with us — everyone is welcome.",
];

export default function Home() {
  const paragraphs = DESCRIPTION_PARAGRAPHS;
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={imagePath("/images/39-theartofliving-ci-041926.jpg")}
            alt="Art of Living CI community embracing and laughing together"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(234,223,205,0.97)_0%,rgba(234,223,205,0.95)_30%,rgba(33,26,22,0.90)_65%,rgba(234,223,205,0.99)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,248,239,0.50),transparent_50%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-16 text-center">
          <div className="rounded-[2rem] border border-background/45 bg-background/28 px-5 py-8 shadow-[0_24px_80px_rgba(36,26,18,0.18)] backdrop-blur-[10px] md:px-10 md:py-10">
          <div className="mb-6 animate-fade-in">
            <Link
              href="/events/art-of-living-aug-2026"
              className="inline-flex max-w-full items-center justify-center rounded-full border border-warm-dark/50 bg-warm-dark px-6 py-3 text-sm font-semibold text-background shadow-[0_16px_40px_rgba(58,37,24,0.28)] transition-all hover:-translate-y-0.5 hover:bg-warm sm:px-8"
            >
              Join us for our next series: The Art of Living
            </Link>
          </div>
          <h1
            className="mb-2 animate-fade-up text-6xl font-bold tracking-tight md:text-7xl lg:text-8xl"
            style={{
              fontFamily: "var(--font-playfair)",
              textShadow: "0 10px 28px rgba(255, 248, 239, 0.18)",
            }}
          >
            <span className="text-foreground">Art of Living CI</span>
          </h1>
          <h2
            className="mb-8 animate-fade-up text-4xl font-light text-warm md:text-5xl lg:text-6xl"
            style={{
              fontFamily: "var(--font-playfair)",
              animationDelay: "0.1s",
              textShadow: "0 10px 24px rgba(255, 248, 239, 0.14)",
            }}
          >
            Contact Improvisation
          </h2>
          <p
            className="mx-auto max-w-2xl animate-fade-up text-xl leading-relaxed text-foreground/88 md:text-2xl font-medium"
            style={{ animationDelay: "0.2s" }}
          >
            A place to move, connect, and come alive.
          </p>
          <p
            className="mx-auto mt-4 max-w-2xl animate-fade-up text-lg leading-relaxed text-foreground/75 md:text-xl"
            style={{ animationDelay: "0.25s" }}
          >
            Beginner-friendly Contact Improvisation classes, workshops, and a
            welcoming movement community. Offering weekly gatherings and
            immersive experiences rooted in belonging, presence, and play.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              href="/events"
              className="px-8 py-3.5 bg-warm text-background font-medium rounded-full hover:bg-warm-light transition-colors"
            >
              Explore Events
            </Link>
          </div>
        </div>
          </div>
      </section>

      {/* Description */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-3xl text-left flex flex-col gap-6">
          {paragraphs.map((text, i) => (
            <p
              key={i}
              className={`text-lg md:text-xl leading-relaxed text-muted-foreground${
                i === paragraphs.length - 1 ? " font-medium" : ""
              }`}
            >
              {text}
            </p>
          ))}
        </div>
      </section>

      {/* SEO Intro */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-3xl text-left">
          <h2
            className="text-2xl md:text-3xl font-bold mb-6 text-foreground"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Is Art of Living CI?
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
            Art of Living CI offers Contact Improvisation classes, workshops,
            movement practices, and community gatherings. Whether you&apos;re
            brand new to contact improv or a seasoned mover, our events are
            designed to cultivate presence, connection, creativity, and embodied
            awareness — in a space that is warm, safe, and deeply welcoming.
          </p>
        </div>
      </section>

      {/* Community Photos */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={imagePath("/images/landing-group.jpg")}
              alt="Art of Living CI community group photo"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={imagePath("/images/landing-hands-circle.jpg")}
              alt="Community hands reaching together in a circle"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={imagePath("/images/landing-dance-duo.jpg")}
              alt="Two dancers sharing weight in contact improvisation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>
      </section>

      {/* Featured Series */}
      <section className="py-24 px-6 bg-card/30">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={imagePath("/images/87-theartofliving-ci-041926.jpg")}
                alt="Art of Living CI community — smiling dancers gathered together"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            <div>
              <p className="text-warm text-sm tracking-[0.2em] uppercase mb-4">
                Featured Series
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold mb-6 text-foreground"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The Art of Living
              </h2>
              <h3 className="text-lg text-muted-foreground mb-4">
                A Four-Week Contact Improvisation Series with Michael Bernal
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                No experience needed. Come as you are and discover freedom,
                belonging, and play.
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                Wednesdays Aug 5 – Sept 2 &middot; 6:15–8:45 PM &middot; *no class Aug 26
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                The Savoy Denver &middot; 2700 Arapahoe St, Denver, CO 80205
              </p>
              <p className="text-sm font-semibold uppercase tracking-wide text-warm mb-8">
                Early Bird &mdash; Sold Out
              </p>
              <Link
                href="/events/art-of-living-aug-2026"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-warm text-background font-medium rounded-full hover:bg-warm-light transition-colors"
              >
                Reserve Your Spot
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 8H13M9 4L13 8L9 12" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Mentorship */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-warm/60 text-sm tracking-[0.3em] uppercase mb-4">
                The Practice of
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold mb-2 text-foreground"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                EMBODIED LISTENING
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Mentorship with Michael Bernal
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                If you&apos;re feeling called to explore this work more
                personally, I offer one-on-one mentorship rooted in embodied
                listening, curiosity, and care. Reach out to begin a
                conversation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-warm/50 text-warm font-medium rounded-full hover:bg-warm hover:text-background transition-all"
              >
                Contact Michael
              </Link>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden order-1 lg:order-2">
              <Image
                src={imagePath("/images/mentorship.jpg")}
                alt="Michael Bernal mentorship"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
