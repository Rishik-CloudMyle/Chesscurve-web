import Reveal from "@/lib/Reveal";
import { Container, Eyebrow, Heading } from "../ui";

const STUDENTS = [
  {
    name: "Arjun Mehta",
    age: 10,
    win: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/student-pride/student-arjun.png",
    badge: "linear-gradient(92deg, #ff8633 5.3%, #ff6800 96.3%)",
  },
  {
    name: "Riya Singh",
    age: 10,
    win: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/student-pride/student-rohan.png",
    badge: "linear-gradient(102deg, #9c33ff 6.7%, #6900cc 88%)",
  },
  {
    name: "Ishaan Kapoor",
    age: 14,
    win: "Gold, Under-14 Regional Chess Olympiad 2024",
    photo: "/assets/student-pride/student-ishaan.png",
    badge: "linear-gradient(92deg, #ff8633 5.3%, #ff6800 96.3%)",
  },
];

export default function StudentPride() {
  return (
    <section className="bg-navy py-16 text-white">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex max-w-[572px] flex-col items-center gap-5 px-6">
          <Eyebrow tone="dark">
            <img src="/assets/student-pride/graduation-cap.png" alt="" className="h-6 w-6" />
            Victory
          </Eyebrow>
          <Heading tone="dark">
            Our students <em>Our Pride</em>
          </Heading>
        </Reveal>

        <Reveal
          stagger
          className="mt-14 flex w-full snap-x snap-mandatory gap-6 overflow-x-auto border-y border-white/10 px-1 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STUDENTS.map((s) => (
            <div
              key={s.name}
              className="flex w-[300px] shrink-0 snap-start items-start rounded-2xl border border-white/10 bg-white p-1 text-left sm:w-[420px] md:w-[540px]"
            >
              <div className="h-[248px] w-[150px] shrink-0 overflow-hidden rounded-xl sm:w-[170px] md:w-[190px]">
                <img src={s.photo} alt={s.name} className="h-full w-full object-cover" />
              </div>
              <div className="relative flex flex-1 flex-col gap-5 p-4">
                <div className="flex flex-col items-start gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-[10px] border-[1.2px] border-navy shadow-[0_2.4px_0_0_var(--color-navy)]"
                    style={{ backgroundImage: s.badge }}
                  >
                    <img src="/assets/student-pride/trophy-icon.svg" alt="" className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold tracking-tight text-navy">{s.name}</p>
                    <p className="text-sm text-ink-soft">Age {s.age}</p>
                  </div>
                  <div className="absolute right-0 top-0 flex items-center gap-1.5 rounded-lg border border-line bg-white px-1.5 py-1 shadow-sm">
                    <img
                      src="/assets/student-pride/flag-india.svg"
                      alt=""
                      className="h-[18px] w-6 rounded-sm"
                    />
                    <span className="text-xs font-medium tracking-tight text-ink-soft">INDIA</span>
                  </div>
                </div>
                <div className="h-px w-full bg-line" />
                <p className="text-lg leading-relaxed text-navy">{s.win}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <div className="mt-4 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-white/10">
            <img
              src="/assets/student-pride/arrow-right.svg"
              alt="Previous"
              className="h-6 w-6 rotate-180"
            />
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-white/10">
            <img src="/assets/student-pride/arrow-right.svg" alt="Next" className="h-6 w-6" />
          </div>
        </div>
      </Container>
    </section>
  );
}
