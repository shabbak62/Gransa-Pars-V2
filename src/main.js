
import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Swiper from 'swiper/bundle'

window.gsap = gsap
window.ScrollTrigger = ScrollTrigger
window.Swiper = Swiper





      gsap.registerPlugin(ScrollTrigger);
      const $ = (s, r = document) => r.querySelector(s),
        $$ = (s, r = document) => [...r.querySelectorAll(s)];

  //Header state: transparent over hero, white when scrolled or a menu is open
      const header = $("#header");
      let menuOpen = false,
        scrolled = false;
      const items = $$(".nav-item");
      const anyOpen = () => items.some((i) => i.classList.contains("open"));
      function paintHeader() {
        header.classList.add("bg-transparent", "text-white");
        header.classList.remove("bg-white", "text-ink");
      }
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          scrolled = self.scroll() > 80;
          header.classList.toggle("is-solid", scrolled); // background + border once scrolled
          if (scrolled && self.direction === 1) closeAll(); // close menus when scrolling down

          const hide =
            self.direction === 1 && scrolled && !menuOpen && !anyOpen();
          // hide fully (header height + its top offset + room for the border/shadow)
          gsap.to(header, {
            y: hide ? -(header.offsetHeight + 48) : 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });
        },
      });

      //Desktop mega menu: CLICK to open, one at a time
      function closeAll(except) {
        items.forEach((i) => {
          if (i !== except) {
            i.classList.remove("open");
            $(".nav-btn", i).setAttribute("aria-expanded", "false");
          }
        });
      }
      items.forEach((item) => {
        const btn = $(".nav-btn", item);
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const willOpen = !item.classList.contains("open");
          closeAll(item);
          item.classList.toggle("open", willOpen);
          btn.setAttribute("aria-expanded", willOpen);
          if (willOpen)
            gsap.fromTo(
              $$(".mega a", item),
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.03, duration: 0.4, delay: 0.08 },
            );
          paintHeader();
        });
        $(".mega", item).addEventListener("click", (e) => e.stopPropagation());
      });
      document.addEventListener("click", () => {
        closeAll();
        paintHeader();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeAll();
          paintHeader();
        }
      });

      //Language
      const lang = $("#lang"),
        langBtn = $("button", lang),
        langList = $("ul", lang);
      langBtn.onclick = (e) => {
        e.stopPropagation();
        closeAll();
        paintHeader();
        const o = langList.classList.toggle("hidden");
        langBtn.setAttribute("aria-expanded", !o);
      };
      document.addEventListener("click", () =>
        langList.classList.add("hidden"),
      );

    //Mobile menu
      const burger = $("#burger"),
        mm = $("#mobileMenu"),
        bars = $$("i", burger);
      burger.onclick = () => {
        menuOpen = !menuOpen;
        mm.classList.toggle("-translate-x-full", !menuOpen);
        document.body.style.overflow = menuOpen ? "hidden" : "";
        burger.setAttribute("aria-expanded", menuOpen);
        gsap.to(bars[0], {
          y: menuOpen ? 8 : 0,
          rotate: menuOpen ? 45 : 0,
          duration: 0.3,
        });
        gsap.to(bars[1], { opacity: menuOpen ? 0 : 1, duration: 0.2 });
        gsap.to(bars[2], {
          y: menuOpen ? -8 : 0,
          rotate: menuOpen ? -45 : 0,
          duration: 0.3,
        });
        if (menuOpen)
          gsap.fromTo(
            "#mobileMenu > ul > li",
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, stagger: 0.07, delay: 0.2, duration: 0.5 },
          );
        paintHeader();
      };
      $$(".acc").forEach(
        (b) =>
          (b.onclick = () => {
            b.nextElementSibling.classList.toggle("hidden");
          }),
      );

   //Generic reveal 
      $$(".reveal").forEach((el) =>
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
      );

// ۱) برای همه‌ی المان‌های .reveal (بخش intro و بقیه)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ۲) فقط برای سکشن solutions، با threshold نیم
const sol = document.getElementById("solutions");

new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting) {
    sol.classList.add("in");
    obs.disconnect();
  }
}, { threshold: 1 }).observe(sol);
document.querySelectorAll(".reveal").forEach((el, i) => io.observe(el));

//Solutions slider: buttons + drag + progresar

      (() => {
        const PROJECTS = [
          {
            name: "Petro & oil construction",
            text: "Design and construction of storage and diversion dams, with a focus on safety and water resource management.",
            img: "./src/images/projects/petro.png",
          },
          {
            name: "Roads & highways",
            text: "Construction and upgrading of road networks, bridges and interchanges.",
            img: "./src/images/projects/lines.png",
          },
          {
            name: "Transmission lines",
            text: "High-voltage towers and power lines built to national and international standards.",
            img: "./src/images/projects/rah.png",
          },
          {
            name: "Dam construction",
            text: "Resilient, high-quality residential complexes with modern, energy-efficient design.",
            img: "./src/images/projects/sad.png",
          },
          {
            name: "Team Working",
            text: "Treatment plants, water transfer lines and urban wastewater networks.",
            img: "./src/images/projects/success.png",
          },
          {
            name: "Tunnels",
            text: "Road and water tunnels excavated in complex geotechnical conditions.",
            img: "./src/images/projects/tonel.png",
          },
        ];


 const sol = document.getElementById("solutions");

// بعد از اینکه اسلایدها داخل #track ساخته شدند:
document.querySelectorAll("#track > *").forEach((el, i) => {
  el.style.setProperty("--i", i);
});

new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting) {
    sol.classList.add("in");
    obs.disconnect();            // فقط یک بار
  }
}, { threshold: 0.35 }).observe(sol);

        const $ = (s, r = document) => r.querySelector(s);
        const track = $("#track"),
          bgWrap = $("#solBgs"),
          thumb = $("#thumb"),
          rail = $("#rail");
        const cur = $("#cur"),
          curLabel = $(".label", cur);
        const GAP = 96,
          BG_OPACITY = 0.14;
        const fill = (p) =>
          p.img ? `background-image:url(${p.img})` : `--c:${p.color}`;
        const cls = (p) => (p.img ? "" : "ph");

        // ساخت اسلاید‌ها و بک‌گراندها
        PROJECTS.forEach((p) => {
          track.insertAdjacentHTML(
            "beforeend",
            `
      <a href="#" class="sol-slide" data-name="${p.name}">
        <div class="sol-img rounded-2xl"><div class="sol-in ${cls(p)}" style="${fill(p)}">
          </div>
        </div>
      <div class="mt-6 flex lg:flex-row flex-col items-start lg:justify-between justify-center lg:gap-8 gap-6">
  <h3 class="lg:text-4xl text-xl font-medium">${p.name}</h3>
  <p class="text-white/80 text-sm leading-7 max-w-md lg:text-right">${p.text}</p>
</div>
      </a>`,
          );
          bgWrap.insertAdjacentHTML(
            "beforeend",
            `<div class="sol-bg ${cls(p)}" style="${fill(p)}"></div>`,
          );
        });
        const slides = [...track.querySelectorAll(".sol-slide")];
        const bgs = [...bgWrap.children];

        const step = () => slides[0].offsetWidth + GAP;
        const maxScroll = () => track.scrollWidth - track.clientWidth;
        let active = 0,
          hovered = null;

        /* ---- اسلاید فعال + بک‌گراند ---- */
        function setActive(i) {
          active = i;
          bgs.forEach((b, k) => (b.style.opacity = k === i ? BG_OPACITY : 0));
          if (hovered) updateCursor(hovered);
        }
        setActive(0);

        // نوار پیشرفت 
        function updateBar() {
          const w = Math.min(1, track.clientWidth / track.scrollWidth);
          const p = track.scrollLeft / (maxScroll() || 1);
          thumb.style.width = w * 100 + "%";
          thumb.style.left = p * (1 - w) * 100 + "%";
        }
        track.addEventListener(
          "scroll",
          () => {
            const i = Math.min(
              slides.length - 1,
              Math.round(track.scrollLeft / step()),
            );
            if (i !== active) setActive(i);
            updateBar();
          },
          { passive: true },
        );
        addEventListener("resize", updateBar);
        updateBar();

        const goTo = (i) => {
          i = Math.max(0, Math.min(slides.length - 1, i));
          track.scrollTo({
            left: Math.min(i * step(), maxScroll()),
            behavior: "smooth",
          });
        };
        $("#next").onclick = () => goTo(active + 1);
        $("#prev").onclick = () => goTo(active - 1);

        // کلیک/درگ روی نوار 
        const seek = (e) => {
          const r = rail.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          track.scrollTo({ left: p * maxScroll() });
        };
        rail.addEventListener("pointerdown", (e) => {
          rail.setPointerCapture(e.pointerId);
          seek(e);
          const mv = (ev) => seek(ev),
            up = () => {
              rail.removeEventListener("pointermove", mv);
              rail.removeEventListener("pointerup", up);
            };
          rail.addEventListener("pointermove", mv);
          rail.addEventListener("pointerup", up);
        });

        // درگ با موس روی سوییپر 
        let down = false,
          sx = 0,
          sl = 0,
          moved = false;
        track.addEventListener("mousedown", (e) => {
          down = true;
          moved = false;
          sx = e.pageX;
          sl = track.scrollLeft;
          track.classList.remove("snap-x");
        });
        addEventListener("mouseup", () => {
          if (!down) return;
          down = false;
          track.classList.add("snap-x");
        });
        track.addEventListener("mousemove", (e) => {
          if (!down) return;
          if (Math.abs(e.pageX - sx) > 5) moved = true;
          track.scrollLeft = sl - (e.pageX - sx);
        });
        track.addEventListener(
          "click",
          (e) => {
            const s = e.target.closest(".sol-slide");
            if (!s) return;
            e.preventDefault(); 
            // جلوگیری از پریدن به بالای صفحه (href="#")
            if (moved) return; // اگر درگ بوده، کلیک حساب نشود
            const i = slides.indexOf(s);
            if (i !== active) goTo(i);
             // کلیک روی قبلی/بعدی = رفتن به آن
          },
          true,
        );
        // موس سفارشی (فقط دستگاه‌های دارای هاور) 
        if (matchMedia("(hover: hover)").matches) {
          gsap.set(cur, { xPercent: -50, yPercent: -50, scale: 0 });
          const xTo = gsap.quickTo(cur, "x", {
            duration: 0.45,
            ease: "power3",
          });
          const yTo = gsap.quickTo(cur, "y", {
            duration: 0.45,
            ease: "power3",
          });
          let shown = false;
          const show = (v) => {
            if (v === shown) return;
            shown = v;
            gsap.to(cur, {
              scale: v ? 1 : 0,
              opacity: v ? 1 : 0,
              duration: 0.3,
              ease: "power2.out",
            });
          };

          window.updateCursor = (s) => {
            const i = slides.indexOf(s);
            cur.dataset.mode =
              i === active ? "eye" : i < active ? "left" : "right";
            curLabel.textContent = s.dataset.name;
          };

          track.addEventListener("mousemove", (e) => {
            const s = e.target.closest(".sol-slide");
            xTo(e.clientX);
            yTo(e.clientY);
            if (!s) {
              hovered = null;
              show(false);
              return;
            }
            hovered = s;
            updateCursor(s);
            show(true);
          });
          track.addEventListener("mouseleave", () => {
            hovered = null;
            show(false);
          });
          track.addEventListener("mousedown", () =>
            gsap.to(cur, { scale: 0.85, duration: 0.2 }),
          );
          addEventListener("mouseup", () => {
            if (shown) gsap.to(cur, { scale: 1, duration: 0.2 });
          });
        } else {
          window.updateCursor = () => {};
        }
      })();

      // Pinned "Building differently"
      const panels = $$(".panel"),
        navWrap = $("#navWrap"),
        navFill = $("#navFill");

      gsap.set($$(".card-txt"), { y: 40, opacity: 0 });
      gsap.set(panels, { clipPath: "inset(100% 0% 0% 0%)" }); 
      // همه پنل‌ها: پایین، مخفی

      //عکس اول: با رسیدن به بخش، خودکار باز و کامل می‌شود (بدون نیاز به اسکرول) 
      const firstTl = gsap.timeline({ paused: true });
      firstTl
        .to(panels[0], {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "power2.inOut",
        })
        .to(
          $(".card-txt", panels[0]),
          { y: 0, opacity: 1, duration: 0.5 },
          "<1.28",
        )
         // متن در ۸۰٪ باز شدن
        .to(navWrap, { opacity: 1, duration: 0.4 }, ">");
         // نوار بعد از کامل شدن عکس اول

      ScrollTrigger.create({
        trigger: "#diff",
        start: "top 90%", 
        // کمی قبل از رسیدن به بالای صفحه شروع می‌شود
        onEnter: () => firstTl.play(),
        onLeaveBack: () => firstTl.reverse(), // اسکرول برعکس: دوباره بسته می‌شود
      });

      /* --- اسلایدهای بعدی: با اسکرول، آرام از پایین به بالا --- */
      const pt = gsap.timeline({
        scrollTrigger: {
          trigger: "#diff",
           // کل بخش قفل می‌شود
          start: "top top",
          end: "+=" + (panels.length - 1) * 200 + "%",
          pin: true,
          scrub: 1.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (navFill) gsap.set(navFill, { scaleY: self.progress });
             // نوار عمودی با اسکرول پر می‌شود
          },
        },
      });

      panels.slice(1).forEach((p) => {
        pt.to(p, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.8,
          ease: "power1.inOut",
        })
          .to($(".card-txt", p), { y: 0, opacity: 1, duration: 0.5 }, "<1.44") 
          // متن در ۸۰٪ باز شدن
          .to({}, { duration: 0.6 });
      });

      // Hero words carousel 
      const viewport = document.querySelector("#heroViewport");
      const container = document.querySelector("#heroWords");

      const originalWords = gsap.utils.toArray(".hero-word");
      const originalCount = originalWords.length;

      // ساخت دو نسخه تکراری
      for (let i = 0; i < 2; i++) {
        originalWords.forEach((word) => {
          container.appendChild(word.cloneNode(true));
        });
      }

      const words = gsap.utils.toArray(".hero-word");

      // عرض یک دور کامل
      const sequenceWidth =
        words[originalCount].offsetLeft - words[0].offsetLeft;

      let currentIndex = originalCount + 1;

      // تغییر کلمه فعال
      function setActive(index) {
        words.forEach((word, i) => {
          word.classList.toggle("active", i === index);
        });
      }

      // محاسبه مرکز کلمه
      function getDistance(index) {
        const wordRect = words[index].getBoundingClientRect();
        const viewportRect = viewport.getBoundingClientRect();

        const wordCenter = wordRect.left + wordRect.width / 2;
        const screenCenter = viewportRect.left + viewportRect.width / 2;

        return screenCenter - wordCenter;
      }

      // شروع در مرکز
      setActive(currentIndex);

      setTimeout(() => {
        gsap.set(container, {
          x: getDistance(currentIndex),
        });

        setInterval(() => {
          currentIndex++;

          // ابتدا کلمه جدید طلایی و بزرگ شود
          setActive(currentIndex);

          // بعد از تغییر ظاهر، به مرکز حرکت کند
          gsap.delayedCall(0.3, () => {
            gsap.to(container, {
              x: `+=${getDistance(currentIndex)}`,
              duration: 0.7,
              ease: "power2.inOut",

              onComplete: () => {
                // بازگشت نامرئی به ابتدای نسخه دوم
                if (currentIndex === originalCount * 2) {
                  gsap.set(container, {
                    x: `+=${sequenceWidth}`,
                  });

                  currentIndex = originalCount;
                  setActive(currentIndex);
                }
              },
            });
          });
        }, 3500);
      }, 500);

    //swiper news
        new Swiper('.news-swiper', {
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
   


      (() => {
        const MARK = "G";
        const SPLIT = 0.55; // محل برش G (0 تا 1 از ارتفاع حرف)
        const BOTTOM_COLOR = "#f0f0f0cc"; // رنگ نیمهٔ پایین
        const ZOOM = 1.8; // بزرگ‌نمایی ویدیو داخل حرف
        const MAX_H = 860; // سقف ارتفاع حرف (px) ← برای بزرگ‌تر شدن G بیشترش کن
        const LINE_OVERLAP = 0.1; // کمتر (حتی منفی) = لبهٔ بالای G بالاتر و حرف بزرگ‌تر
        const HERO_TINT = "rgba(0,0,0,0.6)";
        const BORDER_COLOR = "rgba(240,240,240,0.15)";
        const BORDER_WIDTH = 3;

        // شکل اختصاصی حرف G با مسیر برداری
const G_WIDTH  = 211;
const G_HEIGHT = 176;
const G_PATH = new Path2D(
  "M 121 0 H 73.4 C 32.9 0 0 39 0 87.3 C 0 136.1 36.5 175.75 81.5 175.75 H 211 L 151.5 97.25 H 86.5 L 101.5 118.75 H 125.3 L 142.1 142.6 H 81.5 C 55.1 142.6 33.6 117.8 33.6 87.3 C 33.6 57.6 55.1 33.5 81.5 33.5 H 102.8 Z"
);

        // زمان‌بندی
        const TOP_DELAY = 0.3; // ثانیه: تاخیر ظاهر شدن نیمهٔ بالا بعد از لود
        const TOP_DUR = 2.5; // مدت محو شدن نیمهٔ بالا
        const BOTTOM_TRIGGER = 0; // کوچک‌تر = پایین G زودتر شروع می‌شود (نسبت به ارتفاع intro)
        const BOTTOM_DELAY = 0.4; // ثانیه: مکث بعد از رسیدن به نقطهٔ شروع
        const BOTTOM_DUR = 1.9; // مدت پرده‌برداری از راست به چپ

        const canvas = document.getElementById("markCanvas");
        const out = canvas.getContext("2d");
        const buf = document.createElement("canvas"); // G کامل اینجا کشیده می‌شود، بعد تکه‌تکه روی canvas اصلی می‌آید
        const ctx = buf.getContext("2d");
        const hero = document.querySelector("main > section");
        const video = document.querySelector("#heroBg video");
        const intro = document.getElementById("intro");
        let cw = 0,
          ch = 0,
          H = 0,
          dpr = 1,
          fs = 0,
          scale = 1,
          drawX = 0,
          baseY = 0,
          splitY = 0,
          running = false;

        let tStart = null,
          bStart = null;
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const clamp = (v) => Math.min(1, Math.max(0, v));
        const ease = (t) => t * t * (3 - 2 * t); // smoothstep: شروع و پایان نرم

        function metrics(h) {
          const scale = h / G_HEIGHT;
          const pad = BORDER_WIDTH;

          return {
            ch: h,
            cw: Math.ceil(G_WIDTH * scale + pad * 2),
            scale,
            drawX: pad,
            baseY: 0,
          };
        }

        function detect(g) {
          const off = document.createElement("canvas");

          off.width = g.cw;
          off.height = g.ch;

          const c = off.getContext("2d", {
            willReadFrequently: true,
          });

          // رسم مسیر اختصاصی G
          c.setTransform(g.scale, 0, 0, g.scale, g.drawX, 0);

          c.fillStyle = "#000";
          c.fill(G_PATH, "evenodd");
          // بررسی پیکسل‌های شکل
          const data = c.getImageData(0, 0, g.cw, g.ch).data;

          let first = -1;
          let last = -1;
          let minX = g.cw;

          for (let y = 0; y < g.ch; y++) {
            let n = 0;

            for (let x = 0; x < g.cw; x++) {
              if (data[(y * g.cw + x) * 4 + 3] > 128) {
                n++;

                if (x < minX) minX = x;
              }
            }

            if (n) {
              if (first < 0) first = y;
              last = y;
            }
          }

          return {
            first,
            last,
            minX,
            split: Math.round(g.ch * SPLIT),
          };
        }

        function layout() {
          dpr = Math.min(window.devicePixelRatio || 1, 2);

          // پاس ۱: نسبت ارتفاع نیمهٔ بالا به کل حرف
          let g = metrics(600);
          let d = detect(g);
          const r = (d.split - d.first) / g.ch;

          // پاس ۲: عرض G همیشه حدود ۵۰٪ عرض صفحه است (در همهٔ اسکرین‌ها)
          const WIDTH_RATIO = 0.5; // ← برای بزرگ‌تر/کوچک‌تر شدن G این عدد را عوض کن
          let h = ((innerWidth * WIDTH_RATIO - BORDER_WIDTH * 2) * G_HEIGHT) / G_WIDTH;
          h = Math.round(Math.min(Math.max(h, 120), innerHeight * 0.95));
          g = metrics(h);
          d = detect(g);

          ch = g.ch;
          cw = g.cw;
          scale = g.scale;
          drawX = g.drawX;
          baseY = g.baseY;
          splitY = d.split;

          // بدون کشیدگی: پایین G با اندازهٔ طبیعی خودش
          const glyphBottom = d.last + 1;
          H = Math.ceil(Math.min(ch, glyphBottom + BORDER_WIDTH));

          canvas.style.width = cw + "px";
          canvas.style.height = H + "px";
          canvas.width = buf.width = cw * dpr;
          canvas.height = buf.height = H * dpr;
          canvas.style.marginTop = -splitY + "px";
        }

        // G کامل را در buf می‌کشد (ویدیو در نیمهٔ بالا، رنگ ثابت در نیمهٔ پایین)
        function drawFull() {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, cw, H);

          if (video && video.readyState >= 2 && video.videoWidth) {
            const hr = hero.getBoundingClientRect();
            const vw = video.videoWidth,
              vh = video.videoHeight;
            const s = Math.max(hr.width / vw, hr.height / vh);
            const ox = (hr.width - vw * s) / 2,
              oy = (hr.height - vh * s) / 2;
            const cx = cw / 2,
              cy = hr.height - splitY / 2;
            const rw = cw / ZOOM,
              rh = splitY / ZOOM;
            const sx = (cx - rw / 2 - ox) / s,
              sy = (cy - rh / 2 - oy) / s;
            ctx.drawImage(video, sx, sy, rw / s, rh / s, 0, 0, cw, splitY);
            ctx.fillStyle = HERO_TINT;
            ctx.fillRect(0, 0, cw, splitY);
          } else {
            ctx.fillStyle = "#0f1720";
            ctx.fillRect(0, 0, cw, splitY);
          }

          ctx.fillStyle = BOTTOM_COLOR;
          ctx.fillRect(0, splitY, cw, H - splitY);

          // فقط شکل اختصاصی G باقی بماند
          ctx.globalCompositeOperation = "destination-in";

          ctx.save();
          ctx.translate(drawX, 0);
          ctx.scale(scale, scale);

          ctx.fillStyle = "#000";
          ctx.fill(G_PATH, "evenodd");
          ctx.restore();

          ctx.globalCompositeOperation = "source-over";

          // کادر کم‌رنگ
          ctx.save();

          ctx.translate(drawX, 0);
          ctx.scale(scale, scale);

          ctx.lineWidth = BORDER_WIDTH / scale;
          ctx.lineJoin = "round";
          ctx.strokeStyle = BORDER_COLOR;
          ctx.stroke(G_PATH);

          ctx.restore();
        }
        // نیمهٔ بالا: فقط fade | نیمهٔ پایین: پرده‌برداری از راست به چپ
        function compose(e1, e2) {
          out.setTransform(1, 0, 0, 1, 0, 0);
          out.clearRect(0, 0, canvas.width, canvas.height);
          const sp = Math.round(splitY * dpr),
            W = buf.width,
            Hh = buf.height;

          if (e1 > 0) {
            out.globalAlpha = e1;
            out.drawImage(buf, 0, 0, W, sp, 0, 0, W, sp);
          }
          if (e2 > 0) {
            const vis = Math.round(W * e2); // عرض بخش نمایان‌شده
            out.drawImage(
              buf,
              W - vis,
              sp,
              vis,
              Hh - sp,
              W - vis,
              sp,
              vis,
              Hh - sp,
            );
          }
          out.globalAlpha = 1;
        }

        function loop(now) {
          if (!running) return;
          if (tStart === null) tStart = now;

          const e1 = reduced
            ? 1
            : ease(clamp(((now - tStart) / 1000 - TOP_DELAY) / TOP_DUR));
          const e2 = reduced
            ? 1
            : bStart === null
              ? 0
              : ease(
                  clamp(((now - bStart) / 1000 - BOTTOM_DELAY) / BOTTOM_DUR),
                );

          drawFull();
          compose(e1, e2);
          requestAnimationFrame(loop);
        }

        function start() {
          layout();

          // شروع ظاهر شدن پایین G وقتی اسکرول به میانهٔ بخش About us رسید (یک‌بار)
          const checkBottom = () => {
            if (bStart !== null || !intro) return;
            const r = intro.getBoundingClientRect();
            if (r.top + r.height * BOTTOM_TRIGGER < innerHeight * 0.5)
              bStart = performance.now();
          };
          addEventListener("scroll", checkBottom, { passive: true });
          checkBottom();

          new IntersectionObserver(([e]) => {
            const was = running;
            running = e.isIntersecting;
            if (running && !was) requestAnimationFrame(loop);
          }).observe(canvas);

          let t;
          addEventListener("resize", () => {
            clearTimeout(t);
            t = setTimeout(layout, 150);
          });
          if (window.ResizeObserver && intro) {
            let t2;
            new ResizeObserver(() => {
              clearTimeout(t2);
              t2 = setTimeout(layout, 100);
            }).observe(intro);
          }
        }

        (document.fonts && document.fonts.load
          ? document.fonts.load("900 100px Figtree")
          : Promise.resolve()
        ).then(start, start);
      })();


      // animation careear
       const careers = document.querySelector(".careers-reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        careers.classList.add("show");
        observer.unobserve(careers);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

observer.observe(careers);


//logo animation

  (function () {
    var logo = document.getElementById('garLogo');
    function show() { logo.classList.add('is-visible'); }

    if (!('IntersectionObserver' in window)) { show(); return; }

    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        show();
        observer.disconnect();   // فقط یک بار اجرا می‌شه
      }
    }, { threshold: 0.4 });

    observer.observe(logo);
  })();
    