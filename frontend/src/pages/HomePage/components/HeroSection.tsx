import smartHomeHomePage from "../../../assets/smarthome_homepage.png";
import { IoShieldHalfSharp } from "react-icons/io5";
import { RiAccountCircleLine } from "react-icons/ri";
import { RiAccountPinBoxLine } from "react-icons/ri";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { SlEnergy } from "react-icons/sl";
import { MdOutlineCellWifi } from "react-icons/md";
import Button from "../../../components/layout/Button";
function HeroSection() {
  const featureMenu = [
    {
      icon: (
        <IoShieldCheckmarkOutline className="text-green-600 w-15 h-15 md:w-12 md:h-12 p-2 bg-green-50 rounded-full" />
      ),
      name: "Secure by Design",
    },
    {
      icon: (
        <SlEnergy className="text-green-600 w-15 h-15 md:w-12 md:h-12 p-2 bg-green-50 rounded-full" />
      ),
      name: "Energy Smart",
    },
    {
      icon: (
        <MdOutlineCellWifi className="text-green-600 w-15 h-15 md:w-12 md:h-12 p-2 bg-green-50 rounded-full" />
      ),
      name: "Always Connected",
    },
  ];
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] text-slate-600 w-full">
        <div className="p-10 space-y-3">
          <div className="flex items-center md:justify-center border border-slate-200 shadow-sm w-sm md:w-lg rounded-xl">
            <IoShieldHalfSharp className="w-10 h-10 p-2 text-green-600" />
            <p className="font-medium">Smart Home. Safer Home. Smarter You.</p>
          </div>

          <div className="text-6xl w-full md:text-7xl font-bold">
            <p>
              Smarter living. <br />
              <span className="text-blue-600">Safer home.</span>
            </p>
          </div>

          <div className="text-sm sm:mt-5 w-full">
            <p>
              NguyenShield connects your smart devices in one place, helping you
              protect <br /> your home, stay connected, and enjoy greater
              control anytime, anywhere.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-5">
            <Button style="primary" path="auth/login">
              <RiAccountCircleLine />
              Log In
            </Button>
            <Button style="secondary" path="auth/register">
              <RiAccountPinBoxLine />
              Create Account
            </Button>
          </div>
          <div className="flex justify-between text-center w-3/4">
            {featureMenu.map((item) => (
              <div className="flex items-center gap-1">
                {item.icon}
                <p className="font-bold text-xs md:text-sm">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative w-full h-64 sm:h-80 md:h-full overflow-hidden">
          <img
            src={smartHomeHomePage}
            alt="Modern smart home"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              clipPath:
                "polygon(14% 0, 70% 0%, 100% 0, 100% 96%, 70% 100%, 11% 96%, 0% 70%, 4% 14%)",
            }}
          />

          <div className="pointer-events-none absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-white via-white/60 to-transparent" />
        </div>
      </section>
    </>
  );
}

export default HeroSection;
