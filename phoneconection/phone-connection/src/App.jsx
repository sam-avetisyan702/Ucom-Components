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
      <div className="forPhones">
        <h1 className="forPhoneTitle">Սմարթֆոնների համար</h1>
        <p className="forPhoneText">Փաթեթներ (ինտերնետ, զանգեր և SMS)</p>
      </div>
      <div className="payTypes">
        <button className="prePaid">Կանխավճարային</button>
        <button className="postPaid">հետվճարային</button>
        <button className="postPaid">Մարզային հատուկ առաջարկ</button>
      </div>
      <div className="levelUpCards">
        <div className="levelUpCard">
          <div className="lvlTitleDiv">
            <h1 className="lvlTitle">Level Up+ 2500</h1>
          </div>
          <div className="iconsAndTextes">
            <div className="info">
              <i class="fa-solid fa-globe icon"></i>
              <p className="infoText">
                <b>
                  20 ԳԲ <span className="grayTextes">ինտերնետ</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-solid fa-phone icon"></i>
              <p className="infoText">
                <b>
                  1000 <span className="grayTextes">րոպե</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-regular fa-comment icon"></i>
              <p className="infoText">
                <b>
                  300 <span className="grayTextes">SMS</span>
                </b>
              </p>
            </div>
            <div className="info">
              <img className="uplayImg" src="public/uplay.png" alt="" />
              <p className="infoText">
                <b>
                  35 <span className="grayTextes">հեռուստաալիք՝</span> <br />{" "}
                  <span className="greenTextes">Uplay հարթակում</span>
                </b>
              </p>
            </div>
            <div className="cardBottomPart">
              <div className="price">
                <h1 className="priceText">
                  <b>2 500 ֏</b>
                </h1>
                <p className="moreDetail">
                  <b>Ավելին</b>
                </p>
              </div>
              <div className="button">
                <div className="joinButton">
                  <b>Միանալ</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="levelUpCard">
          <div className="lvlTitleDiv">
            <h1 className="lvlTitle">Level Up+ 3000</h1>
          </div>
          <div className="iconsAndTextes">
            <div className="info">
              <i class="fa-solid fa-globe icon"></i>
              <p className="infoText">
                <b>
                  30 ԳԲ <span className="grayTextes">ինտերնետ</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-solid fa-phone icon"></i>
              <p className="infoText">
                <b>
                  1500 <span className="grayTextes">րոպե</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-regular fa-comment icon"></i>
              <p className="infoText">
                <b>
                  300 <span className="grayTextes">SMS</span>
                </b>
              </p>
            </div>
            <div className="info">
              <img className="uplayImg" src="public/uplay.png" alt="" />
              <p className="infoText">
                <b>
                  35 <span className="grayTextes">հեռուստաալիք՝</span> <br />{" "}
                  <span className="greenTextes">Uplay հարթակում</span>
                </b>
              </p>
            </div>
            <div className="cardBottomPart">
              <div className="price">
                <h1 className="priceText">
                  <b>3 000 ֏</b>
                </h1>
                <p className="moreDetail">
                  <b>Ավելին</b>
                </p>
              </div>
              <div className="button">
                <div className="joinButton">
                  <b>Միանալ</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="levelUpCard">
          <div className="lvlTitleDiv">
            <h1 className="lvlTitle">Level Up+ 4000</h1>
          </div>
          <div className="iconsAndTextes">
            <div className="info">
              <i class="fa-solid fa-globe icon"></i>
              <p className="infoText">
                <b>
                  Անսահմանափակ <span className="grayTextes">ինտերնետ</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-solid fa-phone icon"></i>
              <p className="infoText">
                <b>
                  500 <span className="grayTextes">րոպե</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-regular fa-comment icon"></i>
              <p className="infoText">
                <b>
                  500 <span className="grayTextes">SMS</span>
                </b>
              </p>
            </div>
            <div className="info">
              <img className="uplayImg" src="public/uplay.png" alt="" />
              <p className="infoText">
                <b>
                  35 <span className="grayTextes">հեռուստաալիք՝</span> <br />{" "}
                  <span className="greenTextes">Uplay հարթակում</span>
                </b>
              </p>
            </div>
            <div className="cardBottomPart">
              <div className="price">
                <h1 className="priceText">
                  <b>4 000 ֏</b>
                </h1>
                <p className="moreDetail">
                  <b>Ավելին</b>
                </p>
              </div>
              <div className="button">
                <div className="joinButton">
                  <b>Միանալ</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="levelUpCard">
          <div className="lvlTitleDiv">
            <h1 className="lvlTitle">Level Up+ 5000</h1>
          </div>
          <div className="iconsAndTextes">
            <div className="info">
              <i class="fa-solid fa-globe icon"></i>
              <p className="infoText">
                <b>
                  Անսահմանափակ <span className="grayTextes">ինտերնետ</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-solid fa-phone icon"></i>
              <p className="infoText">
                <b>
                  3000 <span className="grayTextes">րոպե</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-regular fa-comment icon"></i>
              <p className="infoText">
                <b>
                  1000 <span className="grayTextes">SMS</span>
                </b>
              </p>
            </div>
            <div className="info">
              <i class="fa-solid fa-wifi icon"></i>
              <p className="infoText">
                <b>
                  200 <span className="grayTextes">ռոումինգում</span>
                </b>
              </p>
            </div>
            <div className="info">
              <img className="uplayImg" src="public/uplay.png" alt="" />
              <p className="infoText">
                <b>
                  35 <span className="grayTextes">հեռուստաալիք՝</span> <br />{" "}
                  <span className="greenTextes">Uplay հարթակում</span>
                </b>
              </p>
            </div>
            <div className="cardBottomPart">
              <div className="price2">
                <h1 className="priceText">
                  <b>5 000 ֏</b>
                </h1>
                <p className="moreDetail">
                  <b>Ավելին</b>
                </p>
              </div>
              <div className="button">
                <div className="joinButton">
                  <b>Միանալ</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="suggestionsCards">
        <div className="suggestionsCard1">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>Level Up Ուսանողական</b>
            </h1>
            <p className="suggestionsText">
              Ուսանո՞ղ եք։ Միացե՛ք Level Up Ուսանողական <br />
              առաջարկին և ստացեք մինչև 3 անգամ ավելի <br />
              շատ ինտերնետ 2 տարի ժամկետով։
            </p>
            <button className="moreDetailsBtn1">Մանրամասն</button>
          </div>
        </div>

        <div className="suggestionsCard2">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>Էքստրա 3 ԳԲ փաթեթ</b>
            </h1>
            <p className="suggestionsText">
              Էքստրա 3 ԳԲ փաթեթ Level Up-ի և Unity-ի <br /> համար։
            </p>
            <button className="moreDetailsBtn2">Մանրամասն</button>
          </div>
        </div>
        <div className="suggestionsCard3">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>uWelcome</b>
            </h1>
            <p className="suggestionsText">
              Հատուկ առաջարկ զբոսաշրջիկների համար՝ <br /> անսահմանափակ ինտերնետ
              2500 ֏/15 օր։
            </p>
            <button className="moreDetailsBtn3">Մանրամասն</button>
          </div>
        </div>
        <div className="suggestionsCard4">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>uՊարզ</b>
            </h1>
            <p className="suggestionsText">
              Լավագույն սակագնային պլանը բոլոր ցանցերի <br />
              բաժանորդներին նույն սակագնով զանգելու <br />
              համար։ Խոսեք տեղական բոլոր ցանցերում ում <br />
              հետ և երբ ուզում եք միևնույն` 25 դրամ/րոպե <br />
              սակագնով։
            </p>
            <button className="moreDetailsBtn4">Մանրամասն</button>
          </div>
        </div>
        <div className="suggestionsCard5">
          <div className="part1">
            <h1 className="suggestionsTitle">
              <b>
                Ինտերնետ փաթեթներ <br />
                բոլորի համար
              </b>
            </h1>
            <p className="suggestionsText">
              Ընտրեք ձեր նախընտրած ինտերնետ փաթեթը <br />
              և մնացեք կապի մեջ։ Հատուկ առաջարկի <br />
              շրջանակներում Ucom հավելվածով փաթեթն <br />
              ակտիվացնելու դեպքում կստանաք կրկնակի <br />
              ծավալով ինտերնետ նույն վճարի դիմաց։
            </p>
            <button className="moreDetailsBtn5">Մանրամասն</button>
          </div>
        </div>
      </div>
      <div className="goldenNumbers">
        <div className="numberPart1">
          <img className="goldImg" src="public/goldNumbers.webp" alt="" />
        </div>
        <div className="numberPart2">
          <h1 className="goldenNmTitle">
            <b>
              Ucom «գեղեցիկ» <br /> հեռախոսահամարներ
            </b>
          </h1>
          <p className="goldenNmText">
            Միացե՛ք Ucom-ին՝ ընտրելով «գեղեցիկ» հեռախոսահամար։
          </p>
          <button className="selectBtn">
            <b>Ընտրել</b>
          </button>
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
