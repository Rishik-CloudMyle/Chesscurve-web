import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

export default function AIClassroom() {
  return (
    <section id="all-classroom" className="bg-white py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <span className="text-[15px] text-navy">Our platform</span>
          </span>
          <Heading>
            The most advanced <em>AI digital chess classroom.</em>
          </Heading>
          <p className="max-w-xl text-ink-soft">
            Dashboards. Analytics. Homework. Parent view. One place to see everything.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 w-full overflow-hidden rounded-3xl border border-line shadow-lg">
          <img
            src="/assets/ai-classroom/dashboard-mockup.png"
            alt="ChessCurve AI classroom dashboard"
            className="w-full"
          />
        </Reveal>
      </Container>
    </section>
  );
}
