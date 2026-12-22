import Image from "next/image";
import ImageLightbox from "./components/ImageLightbox";

// ===== ข้อมูลทั้งหมดของหน้า แก้ตรงนี้ที่เดียว =====
const EMAIL = "a.nattapong.kong@gmail.com";
const GITHUB_URL = "https://github.com/NaKongDev";
const LINKEDIN_URL = ""; // ใส่ลิงก์ LinkedIn เมื่อมี ปุ่มจะขึ้นเอง
const RESUME_URL = "/Nattapong-Aemlaor-Resume.pdf";

// จุดเด่นแบบอ่านจบใน 5 วินาที
const highlights = [
  { value: "2 ปี", label: "ประสบการณ์พัฒนา Web Application" },
  { value: "React · Next.js · TS", label: "Stack หลักที่ใช้ทำงานทุกวัน" },
  { value: "ใช้งานจริง", label: "ระบบจองคิวผ่าน LINE OA ของหน่วยงานรัฐ" },
];

// สิ่งที่ผมช่วยทีมได้
const strengths = [
  {
    title: "Front-end ที่ทีมดูแลต่อได้",
    desc: "สร้าง UI Components ใช้ซ้ำได้ด้วย Tailwind CSS, MUI และ shadcn/ui วางโครงสร้างโค้ดให้เป็นระเบียบ เพิ่มฟีเจอร์ใหม่ได้เร็ว",
  },
  {
    title: "เชื่อมต่อ Back-end ได้เอง",
    desc: "เขียน REST API ด้วย Express.js ทำงานกับ PostgreSQL และ Supabase จึงคุยกับทีม Back-end ได้ในภาษาเดียวกัน",
  },
  {
    title: "ส่งงานขึ้นใช้จริง",
    desc: "พัฒนาระบบตั้งแต่ออกแบบจนผู้ใช้ใช้งานได้จริงผ่าน LINE OA และ LIFF รองรับทั้งมือถือและคอมพิวเตอร์",
  },
];

const navLinks = [
  { href: "#projects", label: "ผลงาน" },
  { href: "#experience", label: "ประสบการณ์" },
  { href: "#skills", label: "ทักษะ" },
  { href: "#contact", label: "ติดต่อ" },
];

const featured = {
  title: "SRI.1 E-Booking — เว็บจองคิวผ่าน LINE OA สำนักงานสรรพากรพื้นที่ศรีราชา 1",
  problem: "ผู้มาติดต่อต้องมารอคิวหน้าสำนักงานโดยไม่รู้ล่วงหน้าว่าต้องรอนานแค่ไหน",
  did: [
    "พัฒนาเว็บจองคิวที่เปิดใช้ได้ทันทีใน LINE OA ของสำนักงานผ่าน LIFF ผู้ใช้ไม่ต้องติดตั้งแอปเพิ่ม",
    "สร้าง Front-end ด้วย React / Next.js แบบ Responsive ให้จองล่วงหน้าได้ ไม่ต้องมารอที่สำนักงาน",
    "ใช้ Supabase เป็นฐานข้อมูลและ Back-end ระบบจึงไม่มีค่าใช้จ่ายรายเดือน",
    "ออกแบบใหม่ทดแทน LINE bot เดิมที่เขียนด้วย Python / Flask",
  ],
  result:
    "ประชาชนจองคิวล่วงหน้าได้เองผ่าน LINE ที่ใช้อยู่แล้ว ไม่ต้องติดตั้งแอปหรือมารอที่สำนักงาน และหน่วยงานไม่มีค่าใช้จ่ายรายเดือน",
  stack: ["LINE OA", "LIFF", "React", "Next.js", "Supabase"],
};

const companySite = {
  title: "เว็บไซต์บริษัท Harmonious Company Limited",
  url: "https://www.harmonious.co.th",
  label: "harmonious.co.th",
  summary:
    "เว็บไซต์หลักของบริษัทที่ปรึกษาด้าน SAP และ CRM ที่ให้บริการมากว่า 22 ปี ผมรับผิดชอบทั้งเว็บ ตั้งแต่ออกแบบจนขึ้นใช้งานจริง",
  did: [
    "ออกแบบ UX/UI ทั้งเว็บเอง จัดหน้าบริการ ผลงาน และรายชื่อลูกค้าให้อ่านง่าย",
    "พัฒนาหน้าเว็บด้วย Next.js แบบ Responsive รองรับทุกอุปกรณ์",
    "ใช้ Claude Code ช่วยแปลงเป็น WordPress Theme (PHP) ให้ทีมแก้ไขเนื้อหาเองได้โดยไม่ต้องเขียนโค้ด",
  ],
  stack: ["Next.js", "Tailwind CSS", "WordPress", "PHP", "Claude Code"],
};

// โปรเจกต์ถัดไป: เติมข้อมูลแล้วเอาคอมเมนต์ในส่วน Projects ออก
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const otherProjects = [
  {
    title: "[ชื่อโปรเจกต์ที่ 2]",
    desc: "[ปัญหาที่แก้ 1 ประโยค + สิ่งที่คุณทำเอง]",
    stack: ["[Tech]", "[Tech]"],
    href: "#",
  },
  {
    title: "[ชื่อโปรเจกต์ที่ 3]",
    desc: "[ปัญหาที่แก้ 1 ประโยค + สิ่งที่คุณทำเอง]",
    stack: ["[Tech]", "[Tech]"],
    href: "#",
  },
];

const experience = [
  {
    company: "Harmonious Company Ltd.",
    logo: "/logo-harmonious.png",
    period: "เม.ย. 2568 – ปัจจุบัน",
    role: "Front-end Developer",
    points: [
      "ออกแบบ UX/UI และพัฒนาหน้าเว็บเองตั้งแต่ขั้นออกแบบจนขึ้นใช้งานจริง ด้วย React.js, Next.js และ TypeScript รองรับทุกอุปกรณ์",
      "สร้าง UI Components ใช้ซ้ำได้ด้วย Tailwind CSS, MUI และ shadcn/ui",
      "เชื่อมต่อ Front-end กับ REST API และวางโครงสร้างโค้ดให้ดูแลง่าย รองรับฟีเจอร์ใหม่",
    ],
  },
  {
    company: "TTT Brother Co., Ltd.",
    logo: "/logo-ttt.png",
    period: "พ.ค. – ธ.ค. 2567",
    role: "Software Developer (Internship)",
    points: [
      "พัฒนาเว็บไซต์และระบบจัดการข้อมูลด้วย React.js, JavaScript, HTML และ CSS",
      "พัฒนา REST API ด้วย Express.js เพื่อเชื่อมต่อระหว่าง Front-end และ Back-end",
      "ทำงานร่วมกับฐานข้อมูล PostgreSQL สำหรับจัดเก็บและจัดการข้อมูลของระบบ",
      "ประยุกต์ใช้ AI เพิ่มความสามารถให้ฟังก์ชันในระบบ",
    ],
  },
];

const skills = [
  {
    group: "Front-end",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "MUI", "shadcn/ui", "Ant Design"],
  },
  {
    group: "Back-end & Data",
    items: ["Node.js", "Express.js", "Python", "Flask", "REST API", "LINE Messaging API", "LIFF", "PostgreSQL", "MySQL", "Supabase"],
  },
];

// ===== ส่วนประกอบเล็ก ๆ =====
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-blue-900">
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[13px] uppercase tracking-widest text-slate-600">{children}</div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200 bg-white p-7 ${className}`}>{children}</div>
  );
}

// ===== หน้า =====
export default function Home() {
  return (
    <div className="mx-auto max-w-[1080px] px-6">
      {/* Nav */}
      <nav className="flex flex-wrap items-center justify-between gap-4 py-6">
        <a href="#top" className="text-lg font-bold">
          nattapong<span className="text-accent">.dev</span>
        </a>
        <div className="flex flex-wrap gap-6 text-[15px] text-slate-700">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-accent">
              {l.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="flex flex-col-reverse items-center gap-12 py-14 md:flex-row md:py-20">
        <div className="flex flex-1 flex-col gap-5">
          <SectionLabel>Front-end Developer · กรุงเทพ</SectionLabel>
          <h1 className="text-4xl font-bold leading-tight md:text-[52px]">
            สวัสดีครับ ผมณัฐพงศ์
            <br />
            Front-end Developer
            <br />
            ที่ทำเว็บให้<span className="text-accent">คนใช้ได้จริง</span>
          </h1>
          <p className="max-w-[600px] text-lg text-slate-600">
            ประสบการณ์ 2 ปีกับ React.js, Next.js และ TypeScript ปัจจุบันเป็น Front-end Developer
            ที่ Harmonious Company สร้าง UI ที่ทีมนำกลับมาใช้ซ้ำได้ เชื่อมต่อ API ได้เอง
            และเคยพัฒนาระบบจองคิวที่หน่วยงานรัฐใช้งานจริงผ่าน LINE OA
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center rounded-xl bg-accent px-6 font-semibold text-white hover:bg-blue-700"
            >
              ดูผลงาน
            </a>
            <a
              href={RESUME_URL}
              download
              className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 px-6 font-semibold hover:border-slate-500"
            >
              ดาวน์โหลด Resume (PDF)
            </a>
          </div>
        </div>
        <Image
          src="/profile.jpg"
          alt="รูปโปรไฟล์ ณัฐพงศ์ เอี่ยมละออ"
          width={320}
          height={320}
          priority
          className="aspect-square w-full max-w-[320px] rounded-3xl object-cover"
        />
      </section>

      {/* Highlights */}
      <section className="grid gap-4 sm:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.label} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
            <div className="text-2xl font-bold text-accent">{h.value}</div>
            <div className="mt-1 text-sm text-slate-600">{h.label}</div>
          </div>
        ))}
      </section>

      {/* Strengths */}
      <section className="flex flex-col gap-7 pt-20 pb-6">
        <SectionLabel>สิ่งที่ผมช่วยทีมได้</SectionLabel>
        <div className="grid gap-6 md:grid-cols-3">
          {strengths.map((s) => (
            <Card key={s.title}>
              <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
              <p className="text-slate-600">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="flex flex-col gap-7 py-14">
        <SectionLabel>01 — ผลงานเด่น</SectionLabel>
        <Card className="flex flex-col gap-9 p-9 md:flex-row">
          <ImageLightbox
            src="/booking.jpg"
            fullSrc="/booking-full.jpg"
            fullWidth={868}
            fullHeight={1657}
            alt="หน้าจอจองคิวของ SRI.1 E-Booking ใน LINE"
            className="w-full self-start md:w-2/5"
          />
          <div className="flex flex-1 flex-col gap-4">
            <div className="font-mono text-[13px] uppercase tracking-widest text-accent">
              Case study · โปรเจกต์ภายในองค์กร
            </div>
            <h2 className="text-2xl font-bold leading-snug md:text-3xl">{featured.title}</h2>
            <div>
              <b>ปัญหา:</b> <span className="text-slate-600">{featured.problem}</span>
            </div>
            <div>
              <b>สิ่งที่ผมทำ:</b>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-600">
                {featured.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <b>ผลลัพธ์:</b> <span className="text-slate-600">{featured.result}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {featured.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              โปรเจกต์ภายในองค์กร จึงแสดงเฉพาะภาพรวม ยินดีเล่ารายละเอียดเพิ่มเติมในการสัมภาษณ์
            </p>
          </div>
        </Card>


        <Card className="flex flex-col gap-4 p-9">
          <div className="font-mono text-[13px] uppercase tracking-widest text-accent">
            งานในบริษัท · ใช้งานจริง
          </div>
          <h2 className="text-2xl font-bold leading-snug md:text-3xl">{companySite.title}</h2>
          <p className="text-slate-600">{companySite.summary}</p>
          <ul className="list-disc space-y-1.5 pl-5 text-slate-600">
            {companySite.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {companySite.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <a
            href={companySite.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:underline"
          >
            เข้าชมเว็บไซต์ {companySite.label} →
          </a>
        </Card>

        {/* <div className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((p) => (
            <Card key={p.title} className="flex flex-col gap-3">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="text-slate-600">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s, i) => (
                  <Chip key={i}>{s}</Chip>
                ))}
              </div>
              <a href={p.href} className="font-semibold text-accent hover:underline">
                ดูรายละเอียด →
              </a>
            </Card>
          ))}
        </div> */}
      </section>

      {/* Experience */}
      <section id="experience" className="flex flex-col gap-7 py-14">
        <SectionLabel>02 — ประสบการณ์ทำงาน</SectionLabel>
        {experience.map((e) => (
          <Card key={e.company} className="flex flex-col gap-6 md:flex-row">
            <div className="flex items-start gap-4 md:w-72">
              <Image
                src={e.logo}
                alt={`โลโก้ ${e.company}`}
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1 ring-1 ring-slate-200"
              />
              <div>
                <div className="text-lg font-semibold">{e.company}</div>
                <div className="text-slate-600">{e.period}</div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-lg font-semibold">{e.role}</div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-600">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </section>

      {/* Skills */}
      <section id="skills" className="flex flex-col gap-7 py-14">
        <SectionLabel>03 — ทักษะ</SectionLabel>
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((s) => (
            <Card key={s.group}>
              <div className="mb-3 font-semibold">{s.group}</div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <Chip key={i}>{i}</Chip>
                ))}
              </div>
            </Card>
          ))}
          <Card>
            <div className="mb-3 font-semibold">การศึกษา</div>
            <div>มหาวิทยาลัยบูรพา</div>
            <div className="text-slate-600">
              คณะวิทยาการสารสนเทศ สาขาปัญญาประดิษฐ์ประยุกต์และเทคโนโลยีอัจฉริยะ
            </div>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mb-18 mt-14 flex flex-col justify-between gap-7 rounded-3xl bg-slate-900 p-8 text-slate-50 md:flex-row md:items-center md:p-12"
      >
        <div>
          <h2 className="mb-2 text-3xl font-bold">มาคุยกันได้เลยครับ</h2>
          <p className="text-slate-300">เปิดรับตำแหน่ง Front-end / Full-stack Developer</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-12 items-center rounded-xl bg-white px-5 font-semibold text-slate-900 hover:bg-slate-200"
          >
            {EMAIL}
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 font-semibold hover:border-slate-300"
          >
            GitHub
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 font-semibold hover:border-slate-300"
          >
            Resume (PDF)
          </a>
          {LINKEDIN_URL && (
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 font-semibold hover:border-slate-300"
            >
              LinkedIn
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
