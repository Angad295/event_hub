export default function SidebarItem({
  label,
  icon: Icon,
  active = false,
  danger = false,
}) {
  return (
    <li
      className={`
        flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer
        transition
        ${
          active
            ? "bg-[#1b2130] text-white"
            : danger
              ? "text-red-400 hover:bg-[#1b2130]"
              : "hover:bg-[#1b2130]"
        }
      `}
    >
      {Icon && <Icon className="text-lg" />}
      <span className="text-sm font-medium">{label}</span>
    </li>
  );
}
