import "./App.css";

function App() {
  return (
    <>
      <div className="topHeader">
        <div className="top-part1">
          <div className="part1-textes">
            <p className="textes span1"></p>
            <p className="textes"></p>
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
            <img id="logo" src="/uplay_logo.png" alt="logo" />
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
                5G ցանց
              </a>
            </div>
            <div className="uplay">
              <a href="#" className="text5G">
                Uplay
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
      <div className="content">
        <div className="contentImgs">
          <img className="newYearImg" src="public/contentImg.webp" alt="" />
          <div className="family">
            <p className="familyText">
              <b>
                Բացահայտե՛ք{" "}
                <span className="familyTextSpan">
                  ապագայի <br /> հեռուստատեսությունը
                </span>
              </b>
            </p>
            <p className="familyText2">
              <b>
                {" "}
                Ժամանցի նոր փորձառություն
                <br />
                <span className="familyTextSpan">Ucom-ից</span>
              </b>
            </p>
          </div>
        </div>
      </div>
      <div className="contentVideo">
        <div className="videoTitle">
          <h1 className="videoBigTitle">Ինչու ընտրել Uplay` դիտեք այստեղ</h1>
          <p className="videoSmallTitle">
            Անցում կատարեք թիվի և մեդիա հարթակին, վայելեք Ձեր սիրելի ֆիլմերն ու
            հեռուստածրագրերը
          </p>
        </div>
        <div className="video">
          <iframe
            width="1240"
            height="698"
            src="https://www.youtube.com/embed/35OLUSX4x0I"
            title="Ucom | UPlay_Arm_FHD"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
        <div className="videoButtons">
          <p className="videoBtnText">Պատրա՞ստ եք փորձել նորը</p>
          <button className="joinBtn">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
      <div className="uplayInfo">
        <div className="uplayCard1">
          <div className="cardPart1">
            <img className="cardImg" src="public/tv.webp" alt="" />
          </div>
          <div className="cardPart2">
            <h1 className="cardTitle">
              Ժամանակակից և պարզ
              <br /> ինտերֆեյս
            </h1>
            <p className="cardText1">
              <b>Նոր դիզայն՝ ստեղծված Ձեր հարմարավետության համար</b>
            </p>
            <p className="cardText2">
              <b>
                Ինտուիտիվ մենյու, արագ որոնման հնարավորություն,
                <br /> անհատականացված առաջարկներ լավագույն ժամանցի համար։
              </b>
            </p>
          </div>
        </div>

        <div className="uplayCard1">
          <div className="cardPart2-1">
            <h1 className="cardTitle">
              <b>
                <span className="familyTextSpan">Uplay՝</span> ամենուր Ձեզ հետ
              </b>
            </h1>
            <ul className="cardText2">
              <li>Նոր դիզայն՝ ստեղծված Ձեր հարմարավետության համար</li>
              <li>Շարունակեք դիտումը տարբեր սարքերով</li>
              <li>Ներբեռնեք ֆիլմերն օֆլայն դիտման համար</li>
            </ul>
          </div>
          <div className="cardPart2-1Div">
            <img className="cardImg2-1" src="public/uplayOnphone.webp" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
