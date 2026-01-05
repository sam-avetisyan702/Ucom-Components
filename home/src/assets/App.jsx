import "./App.css";

function App() {
  return (
    <>
      <div className="topHeader">
        <div className="top-part1">
          <div className="part1-textes">
            <p className="textes span1">Անհատներ</p>
            <p className="textes">Բիզնես</p>
          </div>
        </div>
        <div className="top-part2">
          <div className="phoneNumber">
            <i className="fa-solid fa-phone icon"></i>
            <p className="phoneNumberText">444 | 011 444 444</p>
          </div>
          <div className="help">
            <i className="fa-solid fa-question"></i>
            <p className="helpText">Օգնություն</p>
          </div>
          <div className="entry">
            <p className="entryText">Մուտք</p>
            <i className="fa-solid fa-angle-down icon"></i>
          </div>
          <div className="lang">
            <i className="fa-solid fa-globe icon"></i>
            <p className="reg">Հայ</p>
            <i className="fa-solid fa-angle-down icon"></i>
          </div>
        </div>
      </div>

      <div className="bottomHeader">
        <div className="bottom-part1">
          <div className="logoDiv">
            <img id="logo" src="/logo.svg" alt="logo" />
          </div>
          <div className="bottom-part1-textes">
            <div className="forHome">
              <a href="#" className="forHomeTextes">
                Տան համար
              </a>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="mobileConnection">
              <a href="#" className="mobileConnectionTextes">
                Շարժական կապ
              </a>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="roaming">
              <a href="#" className="roumingTextes">
                Ռոումինգ
              </a>
            </div>
            <div className="div5G">
              <a href="#" className="text5G">
                5G ցանց <span className="smallGreen">Նոր</span>
              </a>
            </div>
            <div className="uplay">
              <a href="#" className="text5G">
                Uplay <span className="smallGreen">Նոր</span>
              </a>
            </div>
          </div>
        </div>
        <div className="bottom-part2">
          <i className="fa-solid fa-magnifying-glass"></i>
          <div className="onlineShopping">
            <i className="fa-solid fa-cart-shopping"></i>
            <p className="onlineTextes">Առցանց խանութ</p>
          </div>
          <div className="pay">
            <i className="fa-solid fa-wallet"></i>
            <p className="payText">Վճարել</p>
          </div>
        </div>
      </div>
      <div className="combineandSave">
        <div className="combineandSaveDiv">
          <h1 className="combineandSaveTitle">Միավորեք և խնայեք</h1>
          <p className="combineandSaveText">
            Ներկայացրեք առցանց հայտ՝ 1 տարով Unity-ի ցանկացած սակագնային պլանի
            բաժանորդագրվելու համար և <br /> ստացեք 1 ամիս անվճար ծառայություն։
          </p>
          <div className="buttons">
            <div className="buttons1">
              <button className="type1">Երևան</button>
              <button className="type2">Մարզեր</button>
            </div>
            <div className="buttons3">
              <button className="type2">Unity</button>
              <button className="type3">uHome</button>
            </div>
          </div>
        </div>
      </div>
      <div className="unityCards">
        <div className="unityCard">
          <div className="unityTitleDiv">
            <h1 className="unityTitle">Unity 8000</h1>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-wifi icon"></i>
            <p className="cardText">Super Wi-Fi սարք</p>
          </div>
          <div className="packTypes">
            <i class="fa-regular fa-house icon"></i>
            <p className="cardText">
              200 Մբ/վ <span className="grayText">տան ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-globe icon"></i>
            <p className="cardText">
              20 ԳԲ <span className="grayText">ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-phone icon"></i>
            <p className="cardText">
              1000 <span className="grayText">րոպե</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-sim-card icon"></i>
            <p className="cardText">
              2 <span className="grayText">Super Sim</span>
            </p>
          </div>
          <div className="cardBottomPart1">
            <div className="price">
              <h1 className="priceText">8 000 ֏</h1>
              <p className="moreText">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="joinBtnDiv">
              <button className="joinBtn">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        <div className="unityCard">
          <div className="unityTitleDiv">
            <h1 className="unityTitle">Unity 10900</h1>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-wifi icon"></i>
            <p className="cardText">Super Wi-Fi սարք</p>
          </div>
          <div className="packTypes">
            <i class="fa-regular fa-house icon"></i>
            <p className="cardText">
              300 Մբ/վ <span className="grayText">տան ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <img className="uplayImg" src="public/uplay.png" alt="" />
            <p className="cardText">
              200+
              <span className="grayText">
                հեռուստաալիք՝ <br />
                <span className="uplayText">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-tv icon"></i>
            <p className="cardText">
              Անվճար <span className="grayText">Smart TV box</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-globe icon"></i>
            <p className="cardText">
              Անսահմանափակ <span className="grayText">ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-phone icon"></i>
            <p className="cardText">
              2000 <span className="grayText">րոպե</span>
            </p>
          </div>
          <div className="cardBottomPart2">
            <div className="price">
              <h1 className="priceText">10 900 ֏</h1>
              <p className="moreText">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="joinBtnDiv">
              <button className="joinBtn">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        <div className="unityCard">
          <div className="unityTitleDiv">
            <h1 className="unityTitle">Unity 12500</h1>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-wifi icon"></i>
            <p className="cardText">Super Wi-Fi սարք</p>
          </div>
          <div className="packTypes">
            <i class="fa-regular fa-house icon"></i>
            <p className="cardText">
              400 Մբ/վ <span className="grayText">տան ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <img className="uplayImg" src="public/uplay.png" alt="" />
            <p className="cardText">
              200+
              <span className="grayText">
                հեռուստաալիք՝ <br />
                <span className="uplayText">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-ticket icon"></i>
            <p className="cardText">
              Անվճար{" "}
              <span className="grayText">
                Premium WiFi Plus սարք, Smart TV box
              </span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-globe icon"></i>
            <p className="cardText">
              Անսահմանափակ <span className="grayText">ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-phone icon"></i>
            <p className="cardText">
              3000 <span className="grayText">րոպե</span>
            </p>
          </div>
          <div className="cardBottomPart3">
            <div className="price">
              <h1 className="priceText">12 500 ֏</h1>
              <p className="moreText">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="joinBtnDiv">
              <button className="joinBtn">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>

        <div className="unityCard">
          <div className="unityTitleDiv">
            <h1 className="unityTitle">Unity 16000</h1>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-wifi icon"></i>
            <p className="cardText">Super Wi-Fi սարք</p>
          </div>
          <div className="packTypes">
            <i class="fa-regular fa-house icon"></i>
            <p className="cardText">
              600 Մբ/վ <span className="grayText">տան ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <img className="uplayImg" src="public/uplay.png" alt="" />
            <p className="cardText">
              200+
              <span className="grayText">
                հեռուստաալիք՝ <br />
                <span className="uplayText">Uplay հարթակում</span>
              </span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-ticket icon"></i>
            <p className="cardText">
              Անվճար{" "}
              <span className="grayText">
                Fast Sport փաթեթ, Armflix <br />
                ֆիլմադարան, Premium WiFi Plus <br />
                սարք, 2 Smart TV box
              </span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-globe icon"></i>
            <p className="cardText">
              Անսահմանափակ <span className="grayText">ինտերնետ</span>
            </p>
          </div>
          <div className="packTypes">
            <i class="fa-solid fa-phone icon"></i>
            <p className="cardText">
              6000 <span className="grayText">րոպե</span>
            </p>
          </div>
          <div className="cardBottomPart4">
            <div className="price">
              <h1 className="priceText">16 000 ֏</h1>
              <p className="moreText">
                <b>Ավելին</b>
              </p>
            </div>
            <div className="joinBtnDiv">
              <button className="joinBtn">
                <b>Միանալ</b>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="unityAD">
        <p className="unityAdText">
          <b>
            {" "}
            Օգտվեք Unity առաջարկներից, եթե Ձեր հասցեում հասանելի է Ucom ֆիքսված
            կապը։
            <br />
            Հակառակ դեպքում՝ ընտրեք uHome առաջարկներից որևէ մեկը։
            <br />
            Ձեր բնակավայրի ֆիքսված կապի հասանելիությունը կարող եք{" "}
            <span className="adSpan">
              <b>ստուգել այստեղ:</b>
            </span>
          </b>
        </p>
      </div>
      <div className="suggestionsCards">
        <div className="suggestionsCard">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>
                Unity ամանորյա <br /> առաջարկ
              </b>
            </h1>
            <p className="suggestionsText">
              Ամանորյա տոներին ընդառաջ, 08․12․2025 - 31․ <br />
              01․2026 ժամանակահատվածում Unity <br />
              սակագնային պլանին 12 ամսով <br />
              բաժանորդագրվողները կարող են զեղչված <br />
              արժեքով ձեռք բերելսմարթֆոն և <br />
              հեռուստացույց։
            </p>
            <button className="moreDetailsBtn">Մանրամասն</button>
          </div>
          <div className="part2">
            <img className="cardImgs" src="public/discounts.png" alt="" />
          </div>
        </div>
        <div className="suggestionsCard">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>
                Հատուկ առաջարկ <br /> մարզերի համար
              </b>
            </h1>
            <p className="suggestionsText">
              Մինչև 31/12/2025 Գորիս, Գավառ, Իջևան, Սևան, <br /> Արտաշատ, Նոր
              Հաճն, Բյուրեղավան, <br /> Աշտարակ քաղաքների և Ջրվեժ գյուղի <br />{" "}
              բաժանորդները, բաժանորդագրվելով Unity <br /> մարզային փաթեթներին 12
              ամսով, կօգտվեն <br />
              փաթեթից 3 ամիս անվճար։
            </p>
            <button className="moreDetailsBtn">Մանրամասն</button>
          </div>
          <div className="part2">
            <img className="cardImgs" src="public/unityPack.png" alt="" />
          </div>
        </div>
        <div className="suggestionsCard">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>Unity ընկեր</b>
            </h1>
            <p className="suggestionsText">
              Unity-ի փաթեթի բաժանո՞րդ ես: Հրավիրիր <br />
              ընկերներիդ, ընտանիքիդ անդամներին կամ <br />
              գործընկերներիդ, և ձեզնից յուրաքանչյուրը <br />
              կստանա 10 000 դրամ իր Unity հաշվին։
            </p>
            <button className="moreDetailsBtn">Մանրամասն</button>
          </div>
          <div className="part2">
            <img className="cardImgs" src="public/hand.png" alt="" />
          </div>
        </div>
        <div className="suggestionsCard">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>Premium Wi-Fi+</b>
            </h1>
            <p className="suggestionsText">
              Եթե արդեն օգտվում եք Ucom-ի ֆիքսված <br /> ինտերնետ ծառայությունից
              և ցանկանում եք <br /> տան բոլոր անկյուններում ունենալ Wi-Fi-ի{" "}
              <br /> ավելի մեծ թողունակություն և հասանելիության, <br /> ապա
              ակտիվացրեք նոր Premium Wi-Fi+ <br /> ծառայությունը:
            </p>
            <button className="moreDetailsBtn">Մանրամասն</button>
          </div>
          <div className="part2">
            <img className="cardImgs" src="public/device.png" alt="" />
          </div>
        </div>
      </div>
      <div className="unitySuperSim">
        <div className="simPart1">
          <img className="simImg" src="public/ucomTypes.webp" alt="" />
        </div>
        <div className="simPart2">
          <h1 className="simTitle">Unity Super SIM</h1>
          <p className="simText">
            <b>
              Եթե Դուք Unity սակագնային պլանի բաժանորդ եք, Ձեր մտերիմները <br />{" "}
              հնարավորություն ունեն ձեռք բերելու սուպեր շահավետ գնով ու շատ{" "}
              <br /> ներառումներով քարտեր։
            </b>
          </p>
          <button className="moreDetailsBtn2"><b>Մանրամասն</b></button>
        </div>
      </div>
      <footer>
        <div className="footerPart1">
          <div className="ftpt1Textes">
            <p className="callText">Զանգերի սպասարկում 24/7</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-phone"></i>
              <p className="number">011 444 444, 444</p>
            </span>
            <p className="callText">
              Ucom ծառայությունների պայմանների և <br />
              սպասարկման վերաբերյալ կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope"></i>
              <p className="number">444@ucom.am</p>
            </span>
            <p className="callText">
              Գլխամասային գրասենյակ ներկայացման <br />
              ենթակա բոլոր հարցերով կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope"></i>
              <p className="number">info@ucom.am</p>
            </span>
            <p className="callText">Մենք այստեղ ենք</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-location-dot"></i>
              <p className="number">Սպասարկման կենտրոններ</p>
            </span>
          </div>
        </div>
        <div className="footerpart2">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Ucom ընկերություն <br />
              <br />
              Ucom-ի մասին <br />
              <br />
              Ucom-ի ղեկավարները <br />
              <br />
              Կորպորատիվ կառավարում <br />
              <br />
              Նորությունների արխիվ <br />
              <br />
              Գնումներ <br />
              <br />
              Աշխատանք <br />
              <br />
              Հաշվետվություններ <br />
              <br />
              Գործարար էթիկա և համապատասխանություն <br />
            </p>
          </div>
        </div>
        <div className="footerpart3">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Օգնություն <br />
              <br />
              Հետադարձ կապ <br />
              <br />
              Ucom սպասարկման կենտրոններ <br />
              <br />
              Օգտակար հեռախոսահամարներ
            </p>
          </div>
        </div>
        <div className="footerpart4">
          <div className="ftpt2Textes">
            <p className="setionsTextes">
              Տեղեկատվություն <br />
              <br />
              Հայտարարություններ <br />
              <br />
              Անհրաժեշտ փաստաթղթեր
              <br />
              <br />
              Ընդհանուր դրույթներ և պայմաններ
              <br />
              <br />
              Անձնական տվյալների մշակման քաղաքականություն
              <br />
              <br />
              Ծածկույթ
              <br />
              <br />
              ISO 9001 Սերտիֆիկատ
              <br />
              <br />
              ISO 27001 Սերտիֆիկատ
              <br />
              <br />
              ISO 37001 Սերտիֆիկատ
              <br />
              <br />
              ISO 37301 Սերտիֆիկատ
              <br />
              <br />
              Պրոֆիլակտիկ (պահպանման) աշխատանքներ, խափանումներ
              <br />
              <br />
              Պաշտպանություն խարդախություններից
              <br />
              <br />
              Արխիվ
            </p>
          </div>
        </div>
        <div className="footerpart5">
          <div className="app">
            <img src="/ucom.png" alt="" className="ucomAppLogo" />
            <p className="appText">
              <b>Ucom հավելված</b> <br />
              Android-ի և iOS-ի համար
            </p>
            <img src="/QR.jpg" alt="" className="qr" />
          </div>
          <div className="ggPlandAppSt">
            <img src="/GooglePlay.svg" alt="" className="googlePlayImg" />
            <img src="/AppStore.svg" alt="" className="googlePlayImg" />
          </div>
          <div className="icons">
            <img src="/Icons.png" alt="" className="iconsImgs" />
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
