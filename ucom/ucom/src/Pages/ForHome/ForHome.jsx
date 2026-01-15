import "./ForHome.css";
import ForHomeHeader from "./ForHomeComponents/ForHomeHeader/ForHomeHeader";
import ForHomeMain from "./ForHomeComponents/ForHomeMain/ForHomeMain";
import ForHomeFooter from "./ForHomeComponents/ForHomeFooter/ForHomeFooter";

function ForHome() {
  return (
    <>
      <ForHomeHeader />
      <ForHomeMain/>
      <ForHomeFooter/>
    </>
  );
}

export default ForHome;
