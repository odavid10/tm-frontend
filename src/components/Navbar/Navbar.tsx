import { IconLogout } from "@tabler/icons-react";

import { useNavbar } from "./useNavbar";

export const Navbar = () => {
  const { handleLogout } = useNavbar();

  return (
    <nav className="bg-blue-600 fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="w-full px-4 sm:px-8">
        <div className="flex items-center h-16">
          <div
            className="flex items-center gap-4"
            style={{ marginRight: "80%" }}
          >
            <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">
              Task Manager
            </span>
          </div>

          <div className="flex items-center gap-10 sm:gap-8">
            <img
              className="object-cover shadow-md border-2 border-blue-400"
              style={{
                borderRadius: "10px",
                height: 40,
                width: 40,
                margin: 10,
              }}
              src="https://ui-avatars.com/api/?name=User+Demo&background=ffffff&color=2563eb"
              alt="user avatar"
            />

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 pl-4 border-l border-blue-500 text-white hover:text-blue-200 transition-all group"
            >
              <IconLogout stroke={2} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
