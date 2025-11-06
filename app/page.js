
import Contacts from "./Components/Contacts/Contacts";
import FeaturedWorks from "./Components/FeaturedWorks/FeaturedWorks";
import Navegation from "./Components/Navegation/Navegation";
import RecentPosts from "./Components/RecentPosts/RecentPosts";
import StartContent from "./Components/StartContent/StartContent";


export default function Home() {
  return (
    <div >
      <Navegation/>
      <StartContent/>
      <RecentPosts/>
      <FeaturedWorks/>
      <Contacts/>
    </div>
  );
}
