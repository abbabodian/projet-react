import NavbarSocial from './NavbarSocial';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

export default function MainLayout({ children, showSidebars = true }) {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <NavbarSocial />

      <div className="pt-14">
        <div className="max-w-[1920px] mx-auto">
          {showSidebars ? (
            <div className="flex gap-4 px-4 py-4">
              {/* Sidebar Gauche */}
              <div className="hidden lg:block w-[280px] flex-shrink-0">
                <div className="sticky top-16 max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
                  <SidebarLeft />
                </div>
              </div>

              {/* Contenu Central */}
              <div className="flex-1 max-w-[680px] mx-auto">
                {children}
              </div>

              {/* Sidebar Droite */}
              <div className="hidden xl:block w-[320px] flex-shrink-0">
                <div className="sticky top-16 max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
                  <SidebarRight />
                </div>
              </div>
            </div>
          ) : (
            <div className="px-4 py-4">{children}</div>
          )}
        </div>
      </div>
    </div>
  );
}