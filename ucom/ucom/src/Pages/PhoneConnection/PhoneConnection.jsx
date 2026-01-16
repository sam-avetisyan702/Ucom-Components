import "./PhoneConnection.css";
import PhoneConnectionHeader from "./PhoneConnectionComponents/PhoneConnectionHeader/PhoneConnectionHeader";
import PhoneConnectionMain from "./PhoneConnectionComponents/PhoneConnectionMain/PhoneConnectionMain";
import PhoneConnectionFooter from "./PhoneConnectionComponents/PhoneConnectionFooter/PhoneConnectionFooter";

function PhoneConnection() {
  return (
    <>
      <PhoneConnectionHeader />
      <PhoneConnectionMain/>
      <PhoneConnectionFooter/>
    </>
  );
}

export default PhoneConnection;
