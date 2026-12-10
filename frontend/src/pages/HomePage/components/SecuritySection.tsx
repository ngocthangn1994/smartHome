import { IoCheckmarkCircleSharp } from "react-icons/io5";
import { FaBuildingShield } from "react-icons/fa6";

function SecuritySection() {
  const securityList = [
    {
      icon: (
        <IoCheckmarkCircleSharp className="text-green-600 border border-slate-200 rounded-full w-8 h-8 p-1" />
      ),
      name: "End-to-end encryption",
    },
    {
      icon: (
        <IoCheckmarkCircleSharp className="text-green-600 border border-slate-200 rounded-full w-8 h-8 p-1" />
      ),
      name: "Smart threat detection",
    },
    {
      icon: (
        <IoCheckmarkCircleSharp className="text-green-600 border border-slate-200 rounded-full w-8 h-8 p-1" />
      ),
      name: "Privacy first, always",
    },
  ];
  return (
    <>
      <section className="mt-20 bg-sky-50 py-5 text-slate-600">
        <p className="text-blue-600 font-bold text-center my-5">
          BUILT FOR YOUR PEACE OF MIND
        </p>
        <div className="grid grid-cols-3 items-center sm:px-10 gap-1 px-1">
          <div>
            <FaBuildingShield className="text-green-600 h-25 w-25 md:h-40 md:w-40 p-5 rounded-full border" />
          </div>
          <div>
            <p className="text-2xl font-bold">Security You Can Trust</p>
            <p className="text-sm">
              NguyenShield uses enterprise encryption and smartdetection
              <br /> to keep your home and data safe- so you can focus on what
              matters
            </p>
          </div>
          <div className="hidden md:block space-y-1">
            {securityList.map((item) => (
              <div className="flex items-center gap-1 sm:gap-3">
                {item.icon}
                <p className="font-bold">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default SecuritySection;
