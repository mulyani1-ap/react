import MenuCard from './MenuCard'



export default function Menu({menuData}) {
const menu = menuData;
 const numMenu = menu.length;
 return (
 <main>

 {numMenu > 0 ? (
 <>

 <div className="mw-fit mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 justify-items-center justify-center gap-y-20 gap-x-14 mt-10 mb-5">
 {menuData.map((menu) => (
 <MenuCard key={menu.id} menuData={menu} />
 ))}
 </div>
 </>
 ) : (
 <p>We're still working on our menu. Please come back later :)</p>
 )}
 </main>
 );
}

