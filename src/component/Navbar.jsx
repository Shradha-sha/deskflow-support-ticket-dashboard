
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, Menu } from "lucide-react";

const pages = [
  { title: "Dashboard", path: "/dashboard" },
  { title: "Tickets", path: "/tickets" },
];

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const currentPage =
    pages.find((page) => page.path === location.pathname)?.title ||
    "Dashboard";

  const results = pages.filter((page) =>
    page.title.toLowerCase().includes(search.toLowerCase().trim())
  );

  function openPage(path) {
    navigate(path);
    setSearch("");
    setSearchOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-BorderColor bg-BgNavbarColor !text-white">
      <div className="flex min-h-[72px] items-center justify-between gap-3 px-4 sm:px-6">

        {/* Left: Menu and Page Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open sidebar"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <Menu size={22} />
          </button>

          <div className="hidden min-w-0 sm:block">
            <h2 className="mt-1 truncate text-xl font-semibold text-white">
              {currentPage}
            </h2>
          </div>
        </div>

        {/* Right: Search */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative">
            <div className="flex w-48 items-center gap-2 rounded-2xl border border-BorderColor bg-indexColor px-3 sm:w-64">
              <Search size={18} className="shrink-0 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && results[0]) {
                    openPage(results[0].path);
                  }

                  if (event.key === "Escape") {
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search..."
                aria-label="Search pages"
                className="w-full bg-transparent py-2.5 text-sm text-slate-200 outline-none placeholder:text-slate-400"
              />
            </div>

            {searchOpen && search.trim() && (
              <div className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl sm:w-72">
                <p className="px-3 pb-2 text-xs font-semibold uppercase text-slate-400">
                  Pages
                </p>

                {results.length ? (
                  results.map((page) => (
                    <button
                      key={page.path}
                      onClick={() => openPage(page.path)}
                      className="w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
                    >
                      {page.title}
                      <span className="ml-2 text-xs text-slate-400">
                        {page.path}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-3 text-sm text-slate-500">
                    No matching pages found.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}
