import "./Home.css";
import HomeHeader from "./HomeComponents/HomeHeader/HomeHeader";
import HomeMain from "./HomeComponents/HomeMain/HomeMain";
import HomeFooter from "./HomeComponents/HomeFooter/HomeFooter";

function Home() {
  return (
    <>
      <HomeHeader />
      <HomeMain />
      <HomeFooter/>
    </>
  );
}

export default Home;
