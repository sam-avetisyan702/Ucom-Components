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
      <div className="roamingDiv">
        <h1 className="roamingTitle">Ռոումինգ</h1>
        <div className="whitePart">
          <div className="roamingCardPart1">
            <p className="roamingTypes1">
              <span className="type">Ռոումինգ</span>
            </p>
            <p className="roamingTypes2">Միջազգային զանգեր</p>
          </div>
          <div className="roamingCardPart2">
            <div className="country">
              <p className="countryTextes">Երկիր</p>
              <div className="inputBtn">
                <input
                  type="text"
                  name=""
                  placeholder="Նշեք Երկիրը"
                  id="countryInput"
                />
                <button className="searchBtn">
                  <i class="fa-solid fa-magnifying-glass search"></i>{" "}
                  <span className="searchSpan"> Որոնել</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className="directionsText">Հիմնական ուղղություններ</p>
        <div className="countrysDiv">
          <div className="countryCards">
            <div className="countryCard">
              <img src="public/cypros.svg" alt="" />
              <p className="countryText">
                <b>Կիպրոս</b>
              </p>
            </div>
            <div className="countryCard">
              <img src="public/egypt.svg" alt="" />
              <p className="countryText">
                <b>Եգիպտոս</b>
              </p>
            </div>
            <div className="countryCard">
              <img src="public/georgie.svg" alt="" />
              <p className="countryText">
                <b>Վրաստան</b>
              </p>
            </div>
            <div className="countryCard">
              <img src="public/italy.svg" alt="" />
              <p className="countryText">
                <b>Իտալիա</b>
              </p>
            </div>
            <div className="countryCard">
              <img src="public/arab.svg" alt="" />
              <p className="countryText">
                <b>ԱՄԷ</b>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="ucomRoamingandTypes">
        <h1 className="roamingTitle2">
          <b>Ucom ռոումինգ</b>
        </h1>
        <div className="roamingCards">
          <div className="roamingCard">
            <h2 className="roamingCardTitle">Ակտիվացում *121#</h2>
            <p className="roamingCardText">
              <b>
                Արտերկրում Ձեր Ucom <br />
                հեռախոսահամարից օգտվելու <br />
                համար մինչև Հայաստանից <br />
                մեկնելն ակտիվացրեք <br />
                ռոումինգ ծառայությունը: <br />
                Ռոումինգի ակտիվացումն <br />
                անվճար է:
              </b>
            </p>
            <button className="moreDetailBtn1">
              <b>Ավելին</b>
            </button>
          </div>
          <div className="roamingCard">
            <h2 className="roamingCardTitle">
              Խորհուրդներ <br /> ռոումինգի համար
            </h2>
            <p className="roamingCardText">
              <b>
                Ucom ռոումինգի հետ միշտ <br />
                կապի մեջ եղեք Ձեր ընտանիքի <br />
                անդամների և ընկերների հետ <br />
                գործուղման և հանգստի <br />
                ժամանակ:
              </b>
            </p>
            <button className="moreDetailBtn2">
              <b>Ավելին</b>
            </button>
          </div>
          <div className="roamingCard">
            <h2 className="roamingCardTitle">
              Այցելուների <br /> համար
            </h2>
            <p className="roamingCardText">
              <b>
                Նո՞ր եք ժամանել Հայաստան: <br />
                Ձեր բջջային հեռախոսը <br />
                միացնելուն պես Դուք <br />
                անմիջապես կմիանաք Ucom <br />
                ցանցին։
              </b>
            </p>
            <button className="moreDetailBtn3">
              <b>Ավելին</b>
            </button>
          </div>
          <div className="roamingCard">
            <h2 className="roamingCardTitle">
              Ռոումինգ <br />
              ծառայություններ <br />
              օդում
            </h2>
            <p className="roamingCardText">
              <b>
                Շարունակե՜ք մնալ կապի մեջ
                <br />
                նույնիսկ թռիչքի ընթացքում։
                <br />
                Օգտագործեք AeroMobile
                <br />
                ռոումինգ ծառայություններն
                <br />
                ինքնաթիռում՝ պահպանելով
                <br />
                կապը ցանկացած
                <br />
                բարձրության վրա։
              </b>
            </p>
            <button className="moreDetailBtn4">
              <b>Ավելին</b>
            </button>
          </div>
        </div>
        <div className="suggestionsCards">
          <div className="suggestionsCard1">
            <div className="part1">
              <h1 className="suggestionsTitle">
                <b>
                  uTravel ինտերնետ
                  <br /> փաթեթ
                </b>
              </h1>
              <p className="suggestionsText">
                Ճանապարհն ուր էլ որ տանի, Ucom-ի հետ միշտ
                <br />
                կապի մեջ եք։ Վրաստան, ԱՄԷ, Եգիպտոս,
                <br />
                Իտալիա, Իսպանիա, Ավստրիա և մի շարք
                <br />
                հայտնի ուղղություններ մեկնելիս ակտիվացրեք <br />
                uTravel մատչելի ռոումինգ ինտերնետ <br />
                փաթեթներից մեկը։
              </p>
              <button className="moreDetailsBtn1">Մանրամասն</button>
            </div>
          </div>

          <div className="suggestionsCard2">
            <div className="part1">
              <h1 className="suggestionsTitle">
                <b>
                  Ինտերնետ
                  <br /> ռոումինգում
                  <br /> փաթեթներ
                </b>
              </h1>
              <p className="suggestionsText">
                Եթե ցանկանում եք անընդմեջ կիսվել Ձեր
                <br />
                հանգստի գեղեցիկ դրվագներով, ակտիվացրե՛ք
                <br />
                Ինտերնետ ռոումինգում փաթեթներից որևէ
                <br />
                մեկը։
              </p>
              <button className="moreDetailsBtn2">Մանրամասն</button>
            </div>
          </div>
          <div className="suggestionsCard3">
            <div className="part1">
              <h1 className="suggestionsTitle">
                <b>Չաթ ռոումինգում</b>
              </h1>
              <p className="suggestionsText">
                Եգիպտոս, Վրաստան, Հունաստան, ԱՄԷ,
                <br />
                Կիպրոս, Իտալիա, Իսպանիա կամ նշված այլ <br />
                ծովափնյա երկիր մեկնելիս մնացե՛ք կապի մեջ։
              </p>
              <button className="moreDetailsBtn3">Մանրամասն</button>
            </div>
          </div>
        </div>
      </div>
      <div className="dateTextesDiv">
        <p className="dateText">
          <b>
            *06․10․2025թ․-ից ՌԴ-ի տարածքում ռոումինգ ծառայությունների մատուցման
            <span className="greenText">պայմանների</span> փոփոխություն։ <br />
            **01․04․2026թ․-ից Etisalat ԱՄԷ ցանցում գործելու են հետևյալ{" "}
            <span className="greenText">սակագները։</span>
          </b>
        </p>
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
