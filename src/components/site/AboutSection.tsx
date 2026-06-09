import about720 from "@/assets/about-conversation-720.jpg?url";
import about1080 from "@/assets/about-conversation-1080.jpg?url";
import about1600 from "@/assets/about-conversation-1600.jpg?url";
import about720w from "@/assets/about-conversation-720.webp?url";
import about1080w from "@/assets/about-conversation-1080.webp?url";
import about1600w from "@/assets/about-conversation-1600.webp?url";

const ABOUT_WEBP_SRCSET = `${about720w} 720w, ${about1080w} 1080w, ${about1600w} 1600w`;
const ABOUT_JPG_SRCSET = `${about720} 720w, ${about1080} 1080w, ${about1600} 1600w`;
const ABOUT_SIZES = "(min-width: 1024px) 36vw, 100vw";

export function AboutSection() {
  return (
    <section id="about" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-border">
            <picture>
              <source type="image/webp" srcSet={ABOUT_WEBP_SRCSET} sizes={ABOUT_SIZES} />
              <img
                src={about1080}
                srcSet={ABOUT_JPG_SRCSET}
                sizes={ABOUT_SIZES}
                alt="Two executives in conversation in a refined London office"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={1080}
                height={1350}
              />
            </picture>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-8">
          <span className="eyebrow">About</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
            About Kindness in Business Consulting
          </h2>
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-charcoal/85 lg:text-xl">
            At Kindness in Business Consulting, we believe that kindness is not just a personal
            virtue, but a powerful tool for success in the business world.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Our mission is to help organizations promote cultural sensitivity, manage interpersonal
            relationships, improve individual performance and deliver great experiences to the
            customers.
          </p>
          <div className="mt-10 flex items-center gap-4 text-sm text-charcoal/70">
            <span className="h-px w-10 bg-brass" aria-hidden />
            <span className="uppercase tracking-[0.22em] text-xs">London · International</span>
          </div>
        </div>
      </div>
    </section>
  );
}
