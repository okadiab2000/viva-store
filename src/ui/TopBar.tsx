import { LuPartyPopper, LuShieldCheck, LuLock } from "react-icons/lu";

const items = [
  { icon: LuPartyPopper, text: "Free Shipping on Orders Over $49" },
  { icon: LuShieldCheck, text: "30-Day Easy Returns" },
  { icon: LuLock, text: "Secure Payments" },
];

export default function TopBar() {
  return (
    <div className="w-full bg-[#0b3d2e] text-white">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2.5 text-sm font-medium">
        {items.map(({ icon: Icon, text }, i) => (
          <li key={text} className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Icon className="text-lg text-yellow-300" />
              {text}
            </span>
            {i < items.length - 1 && (
              <span className="hidden h-4 w-px bg-white/40 sm:block" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
