import Button from "../ui/Button";

export default function Header() {
  return (
    <header className="bg-gray-100 pt-20">
      <nav className="fixed right-0 left-0 top-0 z-10 bg-gray-100">
        <div className=" container mx-auto p-4 flex justify-between items-center ">
          <img className="h-6" src="logo.png" />
          <div>
            <ul className="flex items-center gap-16 ">
              <li>
                <a href="#" className="nav-link hover:text-green-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-green-500">
                  Service
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-green-500">
                  Feature
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-green-500">
                  Product
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-green-500">
                  Testimonial
                </a>
              </li>
              <li>
                <a href="#" className=" hover:text-green-500">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="flex gap-8">
            <Button variant="primary">Login </Button>
            <Button variant="secondary">Sign up</Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
