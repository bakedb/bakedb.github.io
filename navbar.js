class NavTemplate extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav>
        <ul class="nav_ul">
          <li><a href="/index.html">Home</a></li>
          <li><a href="/projects.html">Projects</a></li>
          <li><a href="/contact.html">Contact Me</a></li>
          <li><a href="/support.html">Support</a></li>
          <li><a href="/css_test.html">CSS Test Page</a></li>
        </ul>
      </nav>
    `;
  }
}

customElements.define('nav-template', NavTemplate);