import PainPointsClassic from "./PainPointsClassic";
import PainPointsStack from "./PainPointsStack";

/* "The common struggle": desktop (lg+) gets the pinned, scroll-stacking
   audience cards; phones and tablets keep the original Cheeku card. Both are
   rendered and switched with CSS so there is no hydration flash. */
export default function PainPoints() {
  return (
    <div id="struggle">
      <div className="lg:hidden">
        <PainPointsClassic />
      </div>
      <div className="hidden lg:block">
        <PainPointsStack />
      </div>
    </div>
  );
}
