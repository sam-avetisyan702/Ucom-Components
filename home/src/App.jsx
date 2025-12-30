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

      <div className="contentImgDiv">
        <img id="contentImg" src="/contentImg.webp" alt="" />
      </div>

      <div className="imgCards">
        <div className="cardImg">
          <img className="img" src="/iphone17.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="/honor.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="/applewatch.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="/star.webp" alt="" />
        </div>
      </div>
      <div className="levelUpCards">
        <div className="lvlUpCard1">
          <h2 className="lvlUpTitle">Level Up+ 3000</h2>
          <div className="iconsAndText">
            <i className="fa-solid fa-earth-africa icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>30 ԳԲ</b>
              </span>{" "}
              ինտերնետ
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-mobile icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>1500</b>
              </span>{" "}
              րոպե
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-regular fa-comment icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>300</b>
              </span>{" "}
              SMS
            </p>
          </div>
          <div className="iconsAndText">
            <img src="/uplay.png" alt="" className="uplayLogo" />
            <p className="wifiText">
              <span className="gb">
                <b>35</b>
              </span>{" "}
              հեռուստաալիք՝ <br />
              <span className="uplayspan">Uplay հարթակում</span>
            </p>
          </div>
          <div className="price">
            <h1 className="priceText">3 000֏</h1>
            <p className="more">
              <b>Ավելին</b>
            </p>
          </div>
          <div className="btn">
            <button className="joinBtn">
              <b>Միանալ</b>
            </button>
          </div>
        </div>

        <div className="lvlUpCard1">
          <h2 className="lvlUpTitle">Level Up+ 4000</h2>
          <div className="iconsAndText">
            <i className="fa-solid fa-earth-africa icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>Անսահմանափակ</b>
              </span>{" "}
              ինտերնետ
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-mobile icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>700</b>
              </span>{" "}
              րոպե
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-regular fa-comment icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>300</b>
              </span>{" "}
              SMS
            </p>
          </div>
          <div className="iconsAndText">
            <img src="/uplay.png" alt="" className="uplayLogo" />
            <p className="wifiText">
              <span className="gb">
                <b>35</b>
              </span>{" "}
              հեռուստաալիք՝ <br />
              <span className="uplayspan">Uplay հարթակում</span>
            </p>
          </div>
          <div className="price">
            <h1 className="priceText">4 000֏</h1>
            <p className="more">
              <b>Ավելին</b>
            </p>
          </div>
          <div className="btn">
            <button className="joinBtn">
              <b>Միանալ</b>
            </button>
          </div>
        </div>

        <div className="lvlUpCard1">
          <h2 className="lvlUpTitle">Level Up+ 5000</h2>
          <div className="iconsAndText">
            <i className="fa-solid fa-earth-africa icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>Անսահմանափակ</b>
              </span>{" "}
              ինտերնետ
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-mobile icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>3000</b>
              </span>{" "}
              րոպե
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-regular fa-comment icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>1000</b>
              </span>{" "}
              SMS
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-wifi icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>200մբ</b>
              </span>{" "}
              ռոումինգում
            </p>
          </div>
          <div className="iconsAndText">
            <img src="/uplay.png" alt="" className="uplayLogo" />
            <p className="wifiText">
              <span className="gb">
                <b>35</b>
              </span>{" "}
              հեռուստաալիք՝ <br />
              <span className="uplayspan">Uplay հարթակում</span>
            </p>
          </div>
          <div className="price2">
            <h1 className="priceText">5 000֏</h1>
            <p className="more">
              <b>Ավելին</b>
            </p>
          </div>
          <div className="btn">
            <button className="joinBtn">
              <b>Միանալ</b>
            </button>
          </div>
        </div>

        <div className="lvlUpCard1">
          <h2 className="lvlUpTitle">Level Up+ 12500</h2>
          <div className="iconsAndText">
            <i className="fa-solid fa-earth-africa icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>Super Wi-Fi սարք</b>
              </span>
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-regular fa-house icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>400 Մբ/վ</b>
              </span>{" "}
              տան ինտերնետ
            </p>
          </div>
          <div className="iconsAndText">
            <img src="/uplay.png" alt="" className="uplayLogo" />
            <p className="wifiText">
              <span className="gb">
                <b>200+</b>
              </span>{" "}
              հեռուստաալիք՝ <br />
              <span className="uplayspan">Uplay հարթակում</span>
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-ticket icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>Անվճար</b>
              </span>{" "}
              Premium WiFi Plus սարք, <br /> Smart TV box
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-regular fa-comment icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>1000</b>
              </span>{" "}
              SMS
            </p>
          </div>
          <div className="iconsAndText">
            <i className="fa-solid fa-mobile icons"></i>
            <p className="wifiText">
              <span className="gb">
                <b>3000</b>
              </span>{" "}
              րոպե
            </p>
          </div>
          <div className="price3">
            <h1 className="priceText">12 500֏</h1>
            <p className="more">
              <b>Ավելին</b>
            </p>
          </div>
          <div className="btn">
            <button className="joinBtn">
              <b>Միանալ</b>
            </button>
          </div>
        </div>
      </div>

      <div className="bigTitleDiv">
        <h1 className="bigTitle">Դարձեք Ucom-ի բաժանորդ Ձեր հեռախոսահամարով</h1>
      </div>

      <div className="subCards">
        <div className="subCard">
          <p className="num">1</p>
          <p className="subText">
            <b>Լրացրեք դիմում հայտը</b>
          </p>
        </div>
        <div className="subCard">
          <p className="num">2</p>
          <p className="subText">
            <b>
              1 աշխատանքային օրվա <br />
              ընթացքում Ձեր <br />
              հեռախոսահամարը կտեղափոխվի
              <br /> Ucom ցանց
            </b>
          </p>
        </div>
        <div className="subCard">
          <p className="num">3</p>
          <p className="subText">
            <b>
              Տեղադրեք քարտը հեռախոսի մեջ և <br /> վայելեք շփումը
            </b>
          </p>
        </div>
      </div>

      <div className="phoneNumberMoveDiv">
        <h2 className="phoneNumberTitle">Բջջային համարի տեղափոխում</h2>
        <p className="phonenmText">
          Ուզում եք միանալ Ucom-ին, բայց չե՞ք ցանկանում փոխել այլ օպերատորի Ձեր
          հեռախոսահամարը: Պարզապես լրացրեք անհրաժեշտ տվյալները ստորև, միացեք
          Ucom-ին:
        </p>
        <div className="userIconandText">
          <i className="fa-solid fa-user user"></i>
          <p className="userText">Տեղափոխվող համարների քանակը անսահմանափակ է</p>
        </div>
        <div className="userIconandText">
          <i className="fa-solid fa-sim-card user"></i>
          <p className="userText">Համարը Ucom-ի ցանց տեղափոխելն անվճար է</p>
        </div>
        <div className="buttons">
          <button className="joinButton">
            <b>Միանալ</b>
          </button>
          <button className="moreBtn">
            <b>Ավելին</b>
          </button>
        </div>
      </div>

      <div className="mobileIdDiv">
        <div className="divImg">
          <img src="/Esim.webp" alt="" className="esimImg" />
        </div>
        <div className="eSimTextes">
          <h1 className="idTitle">
            <b>Mobile ID</b>
          </h1>
          <p className="idText">
            Mobile ID ծառայության շնորհիվ կարող եք անցնել նույնականացում և
            ստորագրել <br />
            փաստաթղթեր էլեկտրոնային եղանակով՝ արագ և անվտանգ։ Ծառայությունը{" "}
            <br />
            հասանելի է վավեր նույնականացման քարտ ունեցող բոլոր ֆիզիկական անձանց։
          </p>
          <button className="detailBtn">
            <b>Մանրամասն</b>
          </button>
        </div>
      </div>

      <div className="chargeDiv">
        <div className="firstDiv">
          <h1 className="cahrgeTitle">Լիցքավորեք Ձեր հաշիվն առցանց</h1>
          <p className="chargeText">
            Մուտքագրեք Ձեր Ucom շարժական կամ ֆիքսված ծառայությունների համարը:
          </p>
          <p className="phoneNumberText2">Հեռախոսահամար</p>
          <p className="entryPhoneNumber">Մուտքագրեք հեռախոսահամարը</p>
          <div className="inputAndPay">
            <input className="input" placeholder="xx xxx xxx" type="text" />
            <div className="walletBtnDiv">
              <i className="fa-solid fa-wallet"></i>
              <p className="payText2">Վճարել</p>
            </div>
          </div>
        </div>
        <div className="secondDiv">
          <h1 className="cahrgeTitle">Ucom հավելվածներ</h1>
          <p className="chargeText">
            Բացահայտեք հարմարավետության նոր ձևաչափ մեր <br /> նորարարական
            բջջային հավելվածների միջոցով։
          </p>
          <div className="ucomTypesDiv">
            <img src="/ucom.png" alt="" className="ucomTypes" />
            <p className="ucomTypesText">Ucom</p>
          </div>
          <div className="ucomTypesDiv">
            <img src="/UplayWithBg.png" alt="" className="ucomTypes" />
            <p className="ucomTypesText">Uplay</p>
          </div>
          <div className="ucomTypesDiv">
            <img src="/Upay.svg" alt="" className="ucomTypes" />
            <p className="ucomTypesText">Upay</p>
          </div>
          <div className="ucomTypesDiv">
            <img src="/Ukid.svg" alt="" className="ucomTypes" />
            <p className="ucomTypesText">uKid</p>
          </div>
        </div>
      </div>

      <div className="packages">
        <div className="forFamily">
          <div className="info">
            <h2 className="familyTitle">Ընտանիքի համար</h2>
            <p className="familyText">
              Տան ինտերնետ, բջջային <br /> ծառայություններ և TV
            </p>
          </div>
          <div className="familyImgDiv">
            <img src="/house.png" className="familyImg" alt="" />
          </div>
        </div>
        <div className="forFamily">
          <div className="info">
            <h2 className="familyTitle">Անհատների համար</h2>
            <p className="familyText">Փաթեթներ (ինտերնետ, զանգեր և SMS)</p>
          </div>
          <div className="familyImgDiv">
            <img src="/personal.png" className="familyImg" alt="" />
          </div>
        </div>
      </div>

      <h1 className="newsTitle">Նորություններ</h1>

      <div className="newsCards">
        <div className="newsCard">
          <img src="/geo.webp" alt="" className="newsCardImg" />
          <p className="newsTitle2">Դեկտեմբեր 26, 2025</p>
          <p className="newsText">
            Վերաբացվեց Ucom-ի վաճառքի և սպասարկման <br /> կենտրոնը Տիգրան Մեծի
            պողոտայում
          </p>
        </div>
        <div className="newsCard">
          <img src="/smart.webp" alt="" className="newsCardImg" />
          <p className="newsTitle2">Դեկտեմբեր 19, 2025</p>
          <p className="newsText">
            Ucom-ի աջակցությամբ «Արևորդի» ՀԿ-ն <br />
            իրականացնում է «Խելացի թռչնադիտարկում» <br />
            կրթական ծրագիրը
          </p>
        </div>
        <div className="newsCard">
          <img src="/5G.webp" alt="" className="newsCardImg" />
          <p className="newsTitle2">Դեկտեմբեր 16, 2025</p>
          <p className="newsText">
            Ամենալայն 5G ծածկույթի ապահովում, Uplay <br />
            հարթակի գործարկում, Cerillion-ի ներդնում․ <br />
            Ucom-ն ամփոփում է 2025 թվականը
          </p>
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
