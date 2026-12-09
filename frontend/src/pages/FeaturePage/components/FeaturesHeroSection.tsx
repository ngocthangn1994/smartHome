import smartHomeHomePage from "../../../assets/smarthome_homepage.png";
import { GiPolarStar } from "react-icons/gi";
import Button from "../../../components/layout/Button";
import { RxAvatar } from "react-icons/rx";
import { FaArrowAltCircleRight } from "react-icons/fa";
import Badge from "../../../components/layout/Badge";
function FeaturesHeroSection() {
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] text-slate-600 w-full">
        <div className="p-10 space-y-3">
          <div className="flex items-center">
            <GiPolarStar className="w-10 h-10 p-2 text-green-600" />
            <p className="font-medium">Features</p>
          </div>
          <div className="text-6xl w-full md:text-7xl font-bold">
            <p>
              Smarter living. <br />
              <span className="text-blue-600">Safer home.</span>
            </p>
          </div>
          <div className="mt-3">
            <p>
              NguyenShield brings all your smart devices together in one place.{" "}
              <br />
              More control, more security, more convenience.
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <Button style="primary" path="auth/register">
              <RxAvatar />
              Create Account
            </Button>
            <Badge options="" style="primary">
              <FaArrowAltCircleRight />
              <p>Preview dashboard</p>
            </Badge>
          </div>
        </div>
        <div className="relative w-full h-64 sm:h-80 md:h-full overflow-hidden">
          <img
            src={smartHomeHomePage}
            alt="Modern smart home"
            style={{
              clipPath:
                "polygon(14% 0, 70% 0%, 100% 0, 100% 96%, 70% 100%, 11% 96%, 0% 70%, 4% 14%)",
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="pointer-events-none absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-white via-white/60 to-transparent" />
        </div>
      </section>
    </>
  );
}

export default FeaturesHeroSection;
