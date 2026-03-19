import { navLinks } from "../constants";

const Navbar = () => {
  return (
    <nav>
      <div>
        <a href="#home" className="flex items-center gap-2">
          <p>Velvet Pour</p>
        </a>
        <ul>
          {navLinks.map((navlink) => (
            <li key={navlink.id}>
              <a href={`#${navlink.id}`}>{navlink.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
