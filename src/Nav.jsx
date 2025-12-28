import React from "react";
import { Link, NavLink } from "react-router-dom";
function Nav(){
    return(
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">UnSeLL</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/shop">Shop</Link>
        </li>
        <li class="nav-item">
          <Link  class="nav-link" to="/about">About</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" to="/services">Services </Link>
          </li>
        <li class="nav-item">
          <Link class="nav-link" to="/login">Login</Link>
        </li>
         <li>
            <Link class="nav-link" to="/test">Test</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
    )
}
export default Nav