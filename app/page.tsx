// ===== ข้อมูลทั้งหมดของหน้า แก้ตรงนี้ที่เดียว =====
const EMAIL = "a.nattapong.kong@gmail.com";
const GITHUB_URL = "https://github.com/NaKongDev";
const LINKEDIN_URL = "#"; // TODO: ใส่ลิงก์ LinkedIn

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
  result: "[ใส่ตัวเลขจริง เช่น จำนวนการจองต่อเดือน หรือเวลารอที่ลดลง]",
  stack: ["LINE OA", "LIFF", "React", "Next.js", "Supabase"],
};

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
    period: "เม.ย. 2568 – ปัจจุบัน",
    role: "Front-end Developer",
    points: [
      "พัฒนา Web Application ด้วย React.js, Next.js และ TypeScript รองรับทุกอุปกรณ์",
      "สร้าง UI Components ใช้ซ้ำได้ด้วย Tailwind CSS, MUI และ shadcn/ui",
      "เชื่อมต่อ Front-end กับ REST API และวางโครงสร้างโค้ดให้ดูแลง่าย ร่วมกับทีมออกแบบ",
    ],
  },
  {
    company: "TTT Brother Co., Ltd.",
    period: "พ.ค. – ธ.ค. 2567",
    role: "Software Developer (Internship)",
    points: [
      "พัฒนาเว็บไซต์และระบบจัดการข้อมูลด้วย React.js",
      "พัฒนาและเชื่อมต่อ Service API ทำงานร่วมกับฐานข้อมูล PostgreSQL",
      "ประยุกต์ใช้ AI เพิ่มความสามารถให้ฟังก์ชันในระบบ",
    ],
  },
];

const skills = [
  {
    group: "Front-end",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "MUI", "shadcn/ui", "Ant Design"],
  },
  {
    group: "Back-end & Data",
    items: ["Node.js", "Express.js", "Python", "Flask", "REST API", "LINE Messaging API", "PostgreSQL", "MySQL"],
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
          <SectionLabel>Front-end Developer · ชลบุรี</SectionLabel>
          <h1 className="text-4xl font-bold leading-tight md:text-[52px]">
            สวัสดีครับ ผมณัฐพงศ์
            <br />
            ผมสร้างเว็บที่ใช้งานง่าย
            <br />
            และ<span className="text-accent">ใช้งานได้จริง</span>
          </h1>
          <p className="max-w-[600px] text-lg text-slate-600">
            นักพัฒนาซอฟต์แวร์ประสบการณ์ 2 ปี ถนัด React.js, Next.js, TypeScript และ Python
            เน้นสร้าง UI Components ที่นำกลับมาใช้ซ้ำได้ และเชื่อมต่อ REST API
            ให้ระบบทำงานได้ลื่นไหลทุกอุปกรณ์
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center rounded-xl bg-accent px-6 font-semibold text-white hover:bg-blue-700"
            >
              ดูผลงาน
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 px-6 font-semibold hover:border-slate-500"
            >
              ติดต่อผม
            </a>
          </div>
        </div>
        {/* รูปโปรไฟล์: วางไฟล์ไว้ที่ public/profile.jpg แล้วเปลี่ยน div นี้เป็น
            <Image src="/profile.jpg" alt="ณัฐพงศ์" width={320} height={320} className="rounded-3xl object-cover" />
            (import Image from "next/image") */}
        <div className="flex aspect-square w-full max-w-[320px] items-center justify-center rounded-3xl bg-slate-200 text-sm text-slate-600">
          รูปโปรไฟล์
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="flex flex-col gap-7 py-14">
        <SectionLabel>01 — ผลงานเด่น</SectionLabel>
        <Card className="flex flex-col gap-9 p-9 md:flex-row">
          {/* ภาพหน้าจอ: ใช้ข้อมูลสมมติหรือเบลอข้อมูลภายในก่อนใส่ */}
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-blue-100 text-sm text-blue-900 md:w-2/5">
            ภาพหน้าจอระบบจองคิว
          </div>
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

        <div className="grid gap-6 md:grid-cols-2">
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
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="flex flex-col gap-7 py-14">
        <SectionLabel>02 — ประสบการณ์ทำงาน</SectionLabel>
        {experience.map((e) => (
          <Card key={e.company} className="flex flex-col gap-6 md:flex-row">
            <div className="md:w-60">
              <div className="text-lg font-semibold">{e.company}</div>
              <div className="text-slate-600">{e.period}</div>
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
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 font-semibold hover:border-slate-300"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
