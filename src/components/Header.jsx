import React from "react";

function NavBar() {
  return (
    <nav
      class="navbar border-bottom border-body"
      style={{
        backgroundColor: "black",
      }}
    >
      <div class="container-fluid">
        <a
          class="navbar-brand"
          style={{
            fontSize: "30px",
            marginLeft: "40px",
          }}
        >
          <b
            style={{
              color: "red",
            }}
          >
            NetFlix
          </b>
          <span
            style={{
              color: "white",
              fontSize: "20px",
            }}
          >
            Angelo
          </span>
        </a>
        <form class="d-flex" role="search">
          <input
            class="form-control me-4"
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
        </form>
      </div>
    </nav>
  );
}

export default NavBar;
