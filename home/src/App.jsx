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
      <div className="lvlUpCard1">
        <h2 className="lvlUpTitle">Level Up+ 3000</h2>
        <div className="iconsAndText">
          <i className="fa-solid fa-earth-africa icons"></i>
          <p className="wifiText">
            <span className="gb">
              <b>30 ԳԲ</b>
            </span>
            ինտերնետ
          </p>
        </div>
        <div className="iconsAndText">
          <i className="fa-solid fa-mobile icons"></i>
          <p className="wifiText">
            <span className="gb">
              <b>1500</b>
            </span>
            րոպե
          </p>
        </div>
        <div className="iconsAndText">
          <i className="fa-regular fa-comment icons"></i>
          <p className="wifiText">
            <span className="gb">
              <b>300</b>
            </span>
            SMS
          </p>
        </div>
        <div className="iconsAndText">
          <img src="/uplay.png" alt="" className="uplayLogo" />
          <p className="wifiText">
            <span className="gb">
              <b>35</b>
            </span>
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
            </span>
            ինտերնետ
          </p>
        </div>

        <div className="iconsAndText">
          <i className="fa-solid fa-mobile icons"></i>
          <p className="wifiText">
            <span className="gb">
              <b>700</b>
            </span>
            րոպե
          </p>
        </div>

        <div className="iconsAndText">
          <i className="fa-regular fa-comment icons"></i>
          <p className="wifiText">
            <span className="gb">
              <b>300</b>
            </span>
            SMS
          </p>
        </div>

        <div className="iconsAndText">
          <img src="/uplay.png" alt="uplay" className="uplayLogo" />
          <p className="wifiText">
            <span className="gb">
              <b>35</b>
            </span>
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
    </>
  );
}

export default App;
