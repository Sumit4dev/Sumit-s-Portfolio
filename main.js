
/* ==========================================
   1. PROJECT PORTFOLIO DATA
========================================== */

const P = [
  ["Shaan & Stitch", "shop", "shaanandstitch.com"],
  ["Nex Living", "shop", "nex-living.com"],
  ["Narayanji Gajakwale", "shop", "narayanjigajakwale.in"],
  ["Wolvenix", "shop", "wolvenix.in"],
  ["Volamarts", "shop", "volamarts.com"],
  ["VS Jewels", "shop", "vsjewels.in"],
  ["Eva Jewellery", "shop", "evajewellery.in"],
  ["Aayuritz", "wp", "aayuritz.com"],
  ["Volante International", "wp", "volanteintl.com"],
  ["IIG India", "wp", "iigindia.com"],
  ["HS Foundation", "wp", "hs.foundation"],
  ["Amba Shakti", "wp", "ambashakti.com"],
  ["Indifoss (staging)", "wp", "indifoss.nyasatech.in"],
  ["Cube Club (staging)", "wp", "cube.nyasadigital.com"]
];

const track = document.getElementById("track");

if (track) {
  track.innerHTML = P.map(p => `
    <a class="proj ${p[1]}"
       href="https://${p[2]}/"
       target="_blank"
       rel="noopener noreferrer">

      <div class="top">
        <span>${p[1] === "shop" ? "Shopify" : "WordPress"}</span>
        <span>${/staging/.test(p[0]) ? "Staging" : "Live"}</span>
      </div>

      <div>
        <h3>${p[0].replace(" (staging)", "")}</h3>
        <small>${p[2]}</small>
      </div>

      <span class="go">Visit site</span>

    </a>
  `).join("");
}


/* ==========================================
   2. TECHNOLOGY MARQUEE
========================================== */

const technologies = [
  "WordPress",
  "Shopify",
  "WooCommerce",
  "Elementor",
  "Tailwind CSS",
  "React.js",
  "ACF",
  "Meta Ads pages"
];

const mq = document.getElementById("mq");

if (mq) {
  mq.innerHTML = [...technologies, ...technologies, ...technologies, ...technologies]
    .map(t => `<span>${t}</span>`)
    .join("");
}


/* ==========================================
   3. GSAP ANIMATION INITIALIZATION
========================================== */

if (
  window.gsap &&
  window.ScrollTrigger &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();


  /* ==========================================
     4. DESKTOP ANIMATIONS
  ========================================== */

  mm.add("(min-width: 769px)", () => {

    // Hero entrance animation
    const heroTimeline = gsap.timeline({
      defaults: {
        overwrite: "auto"
      }
    });

    heroTimeline
      .from(".copy h1 i", {
        yPercent: 110,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1
      })

      .from(".disc", {
        scale: 0.6,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, 0)

      .from("#stage img", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, 0.2)

      .from(".badge", {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.1
      }, 0.7)

      .from(".pill,.sub,.copy .row", {
        opacity: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.08
      }, 0.4);


    // Scroll progress bar
    gsap.to("#bar", {
      scaleX: 1,
      ease: "none",

      scrollTrigger: {
        start: 0,
        end: "max",
        scrub: 0.5
      }
    });


    // Hero parallax
    if (document.querySelector("#ghost")) {

      gsap.to("#ghost", {
        xPercent: -12,
        ease: "none",

        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

    }


    // Scroll reveal animations
    ScrollTrigger.batch(
      ".bento .tile,.job,.proj",
      {
        start: "top 92%",
        once: true,

        onEnter: elements => {

          gsap.fromTo(
            elements,

            {
              y: 24,
              opacity: 0
            },

            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power2.out",
              stagger: 0.06,
              overwrite: true,
              clearProps: "transform"
            }
          );

        }
      }
    );


    // Timeline progress
    if (document.querySelector(".tl .fl")) {

      gsap.to(".fl", {
        scaleY: 1,
        ease: "none",

        scrollTrigger: {
          trigger: ".tl",
          start: "top 70%",
          end: "bottom 70%",
          scrub: 1
        }
      });

    }

  });


  /* ==========================================
     5. MOBILE ANIMATIONS
  ========================================== */

  mm.add("(max-width: 768px)", () => {

    // Lightweight hero entrance
    const mobileTimeline = gsap.timeline({
      defaults: {
        overwrite: "auto"
      }
    });

    mobileTimeline

      .from(".copy h1 i", {
        y: 25,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        stagger: 0.08
      })

      .from(".sub,.pill", {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: "power1.out"
      }, 0.2);


    // Lightweight scroll reveals
    ScrollTrigger.batch(
      ".bento .tile,.job,.proj",
      {
        start: "top 95%",
        once: true,

        onEnter: elements => {

          gsap.fromTo(
            elements,

            {
              y: 12,
              opacity: 0
            },

            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: "power1.out",
              stagger: 0.04,
              overwrite: true,
              clearProps: "transform"
            }
          );

        }
      }
    );


    // Lightweight timeline animation
    if (document.querySelector(".tl .fl")) {

      gsap.to(".fl", {
        scaleY: 1,
        ease: "none",

        scrollTrigger: {
          trigger: ".tl",
          start: "top 85%",
          end: "bottom 85%",
          scrub: 1
        }
      });

    }

  });


  /* ==========================================
     6. SCROLLTRIGGER REFRESH
  ========================================== */

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

} else {

  // Fallback when GSAP is unavailable
  document.querySelectorAll(".fl").forEach(el => {
    el.style.transform = "scaleY(1)";
  });

  const bar = document.querySelector("#bar");

  if (bar) {
    bar.style.transform = "scaleX(1)";
  }

}
