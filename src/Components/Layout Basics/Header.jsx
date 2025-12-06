import React from "react";
import { Link, NavLink } from "react-router";

const Header = () => {
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/store">Store</NavLink>
      </li>
    </>
  );

  return (
    <div className="flex justify-between container mx-auto items-center z-999">
      <div>
        <Link to="/">
          <h2 className="logo text-5xl">Game Now</h2>
        </Link>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <nav>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </nav>
        </div>
        <nav>
          <ul className="menu menu-horizontal text-xl gap-3">{links}</ul>
        </nav>
      </div>
      <div>
        <Link to="auth/login">
          <button className="bg-white/20 backdrop-blur-[3px] text-[18px] px-6 py-2.5 rounded-xl border border-white/0 hover:border-white/40 cursor-pointer">
            Login/Signup
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
