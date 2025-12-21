import Link from "next/link";
import { ModeToggle } from "./mode-toggle";

export default function Navbar() {
  return (
    <nav className=" bg-white dark:bg-gray-900 px-6 py-4 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
      <div className="flex items-center justify-between max-w-7xl w-full mx-auto">
        <Link href={"/"}>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Mr Random
          </h2>
        </Link>

        <ul className="flex gap-6 items-center">
          <Link
            className="font-medium text-gray-700 dark:text-gray-300 cursor-pointer hover:text-black dark:hover:text-white transition"
            href={"/admin"}
          >
            Admin
          </Link>
          <Link
            className="font-medium text-gray-700 dark:text-gray-300 cursor-pointer hover:text-black dark:hover:text-white transition"
            href={"/admin"}
          >
            About
          </Link>

          <ModeToggle />
        </ul>
      </div>
    </nav>
  );
}
