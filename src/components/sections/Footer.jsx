import SosialMedia from "../icons/SosialMedia";
import Button from "../ui/Button";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container grid-cols-[2fr_1fr_1fr_2fr] mx-auto   p-10 gap-4 grid">
        <div className="flex flex-col gap-4">
          <img
            className="h-6 w-40"
            src="https://anzi15.github.io/Nexcent/src/assets/nexcent-logo-white.png"
          />
          <p> Copyright © 2025 Nexcent itd.</p>
          <p>All rights reserved.</p>
          <SosialMedia />
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-bold mb-2">Company</h4>
          <ul>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
            <li>
              <a href="#">Pricing</a>
            </li>
            <li>
              <a href="#">Testimonias</a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-bold mb-2">Support</h4>
          <ul>
            <li>
              <a href="#">Help Center</a>
            </li>
            <li>
              <a href="#">Terms of Service</a>
            </li>
            <li>
              <a href="#">Legal</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Status</a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-bold mb-2">Stay up to date</h4>
          <form className="flex gap-2 rounded-md bg-gray-600 p-2 justify-between">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full"
            />

            <Button variant="outline" className="!p-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="32"
                  d="m53.12 199.94l400-151.39a8 8 0 0 1 10.33 10.33l-151.39 400a8 8 0 0 1-15-.34l-67.4-166.09a16 16 0 0 0-10.11-10.11L53.46 215a8 8 0 0 1-.34-15.06M460 52L227 285"
                />
              </svg>
            </Button>
          </form>
        </div>
      </div>
    </footer>
  );
}
