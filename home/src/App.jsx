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
            <i class="fa-solid fa-angle-down icon"></i>
          </div>
          <div className="lang">
            <i class="fa-solid fa-globe icon"></i>
            <p className="reg">Հայ</p>
            <i class="fa-solid fa-angle-down icon"></i>
          </div>
        </div>
      </div>
      <div className="bottomHeader">
        <div className="bottom-part1">
          <div className="logoDiv">
            <img id="logo" src="public/logo.svg" alt="" />
          </div>
          <div className="bottom-part1-textes">
            <div className="forHome">
              <a href="" className="forHomeTextes">
                Տան համար
              </a>
              <i class="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="mobileConnection">
              <a href="" className="mobileConnectionTextes">
                Շարժական կապ
              </a>
              <i class="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="roaming">
              <a href="" className="roumingTextes">
                Ռոումինգ
              </a>
            </div>
            <div className="div5G">
              <a href="" className="text5G">
                5G ցանց <span className="smallGreen">Նոր</span>
              </a>
            </div>
            <div className="uplay">
              <a href="" className="text5G">
                Uplay <span className="smallGreen">Նոր</span>
              </a>
            </div>
          </div>
        </div>
        <div className="bottom-part2">
          <i class="fa-solid fa-magnifying-glass"></i>
          <div className="onlineShopping">
            <i class="fa-solid fa-cart-shopping"></i>
            <p className="onlineTextes">Առցանց խանութ</p>
          </div>
          <div className="pay">
            <i class="fa-solid fa-wallet"></i>
            <p class="payText">Վճարել</p>
          </div>
        </div>
      </div>
      <div className="contentImgDiv">
        <img id="contentImg" src="public/contentImg.webp" alt="" />
      </div>
      <div className="imgCards">
        <div className="cardImg">
          <img className="img" src="public/iphone17.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="public/honor.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="public/applewatch.webp" alt="" />
        </div>
        <div className="cardImg">
          <img className="img" src="public/star.webp" alt="" />
        </div>
      </div>
    </>
  );
}

export default App;
