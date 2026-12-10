import { TbCircleCheckFilled } from "react-icons/tb";
import smartHomeDashboard from "../../../assets/landing/smarthome_dashboard.png";

function FeaturesPhone() {
  return (
    <>
      <section className="items-center text-slate-600 grid grid-cols-1 md:grid-cols-[0.4fr_0.6fr] mt-5 p-3 gap-10 bg-blue-50 hover:shadow-sm">
        <div className="p-5 space-y-5 border-l-5 border-blue-200 rounded hover:border-blue-300">
          <p className="font-bold text-slate-900 text-4xl w-sm">
            See your home <br /> at a glance.
          </p>
          <p>
            A clean, easy-to-use dashboard gives you real-time status of your
            devices, doors, lights, and infoor temperature all in one place.
          </p>
          <div className="w-20 h-1 bg-blue-600 rounded-4xl"></div>
        </div>
        <div className="ring-1 ring-slate-100 p-5 rounded-xl shadow-sm">
          <img
            src={smartHomeDashboard}
            className="rounded-2xl w-120 md:w-220 h-full object-cover"
          />
        </div>
      </section>
    </>
  );
}

export default FeaturesPhone;
