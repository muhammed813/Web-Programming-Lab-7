import { Outlet } from "react-router";
import NavBar from "./NavBar";

function Layout({ theme, onToggleTheme }) {
  return (
    <div className={`app-shell ${theme}`}>
      <header>
        <NavBar theme={theme} onToggleTheme={onToggleTheme} />
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Simple Online Shop - Assignment 7</p>
      </footer>
    </div>
  );
}

export default Layout;