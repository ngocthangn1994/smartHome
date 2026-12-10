import { RxAvatar } from "react-icons/rx";
import { FaHome } from "react-icons/fa";
import { FaStackOverflow } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      title: "Create an account",
      description: "Sign up for a NguyenShield account in just a few steps.",
      icon: (
        <RxAvatar className="text-6xl text-blue-600 p-2 bg-sky-100 rounded-full" />
      ),
    },
    {
      title: "Add your devices",
      description: "Connect your smart devices to your dashboard.",
      icon: (
        <FaStackOverflow className="text-6xl text-blue-600 p-2 bg-sky-100 rounded-full" />
      ),
    },
    {
      title: "Manage your home",
      description: "Control, monitor, and automate your home from one place.",
      icon: (
        <FaHome className="text-6xl text-blue-600 p-2 bg-sky-100 rounded-full" />
      ),
    },
  ];
  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-col items-center">
          <p className="text-4xl font-bold">How it works.</p>
          <div className="w-12 h-1 bg-blue-300"></div>
        </div>
        <div className="grid grid-cols-3">
          {steps.map((step) => (
            <div className="flex flex-col justify-center items-center p-3 hover:border-b-4 border-blue-400 rounded-xl">
              <span> {step.icon}</span>
              <p className="text-xl font-bold">{step.title}</p>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HowItWorks;
