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

        <div className="uplayCard1">
          <div className="cardPart1">
            <img className="cardImg" src="public/tv_box.webp" alt="" />
          </div>
          <div className="cardPart2">
            <h1 className="cardTitle">
              Android սարք բարձրակարգ
              <br /> ժամանցի համար
            </h1>
            <p className="cardText1">
              <b>
                Սովորական հեռուստացույցը դարձրեք սմարթ՝ մեկ
                <br /> սարքով
              </b>
            </p>
            <ul className="cardText2">
              <li>Նրբաճաշակ և կոմպակտ դիզայն</li>
              <li>
                Ակնթարթային միացում և սահուն նավիգացիա Android <br /> համակարգի
                շնորհիվ
              </li>
              <li>Ձայնային հեռակառավարման վահանակ</li>
              <li>
                Պատկերի և ձայնի բարձր որակ՝ 4K և Dolby Vision <br />{" "}
                տեխնոլոգիաներով
              </li>
              <li>YouTube և Netflix հավելվածների հասանելիություն</li>
            </ul>
            <button className="buyBtn">
              <b>Գնել</b>
            </button>
          </div>
        </div>
      </div>
      <div className="posterDiv">
        <div className="posterBigCard">
          <img className="tapys" src="public/tape.svg" alt="" />
          <div className="cardContent">
            <h1 className="bigTitle">
              <b>
                Հայկական և<br /> համաշխարհային
                <br /> բազմազան
                <br /> բովանդակություն
              </b>
            </h1>
            <div className="iconAndTextes">
              <img className="imgIcon" src="public/live_green.png" alt="" />
              <div className="contentText">
                <h2 className="infoTitle">
                  <b>200+ հեռուստաալիք</b>
                </h2>
                <p className="infoText">
                  <b>Թեմատիկ փաթեթներ</b>
                </p>
              </div>
            </div>
            <div className="iconAndTextes">
              <img className="imgIcon2" src="public/vod_green.png" alt="" />
              <div className="contentText">
                <h2 className="infoTitle">
                  <b>Հարուստ տեսադարան(VoD)</b>
                </h2>
                <p className="infoText">
                  <b>
                    Լավագույն ֆիլմեր, սիրված
                    <br /> սերիալներ,բազմաժանր հաղորդումներ
                    <br /> յուրաքանչյուրի համար
                  </b>
                </p>
              </div>
            </div>
            <div className="iconAndTextes">
              <img className="imgIcon3" src="public/syncing_green.png" alt="" />
              <div className="contentText">
                <h2 className="infoTitle">
                  <b>Թոփ հարթակներ</b>
                </h2>
                <p className="infoText">
                  <b>
                    YouTube, Netflix և այլ հավելվածների
                    <br /> հասանելիություն
                  </b>
                </p>
              </div>
            </div>
            <div className="iconAndTextes">
              <img className="imgIcon4" src="public/armflix_green.png" alt="" />
              <div className="contentText">
                <h2 className="infoTitle">
                  <b>
                    Բացառիկ
                    <br /> համագործակցություն Armflix-ի
                    <br /> հետ
                  </b>
                </h2>
                <p className="infoText">
                  <b>
                    Հասանելիություն հայկական ֆիլմերի
                    <br /> ամենամեծ հարթակի բովանդակությանը
                  </b>
                </p>
              </div>
            </div>
          </div>
          <img className="tapys" src="public/tape.svg" alt="" />
        </div>
      </div>
      <div className="multiDivaceDiv">
        <div className="multiContent">
          <h1 className="multiTitle">
            <b>Միաժամանակյա դիտում</b>
          </h1>
          <p className="multiText">
            <b>
              Հայաստանի ամբողջ տարածքում մուտք գործեք Uplay հարթակ և <br />{" "}
              վայելեք միաժամանակյա դիտման հնարավորությունը մինչև 5 <br />
              սարքավորմամբ (հեռուստացույց, սմարթֆոն, պլանշետ կամ նոթբուք)
            </b>
          </p>
          <button className="joinBtn marginBtn">
            <b>Միանալ</b>
          </button>
        </div>
      </div>
      <div className="uplayAbilities">
        <h1 className="abilitiTitle">
          Ժամանակակից լուծումներ ամբողջ ընտանիքի համար
        </h1>
        <h4 className="abilitiTitle2">
          Հեռուստատեսության նոր ձևաչափ, որը կփոխի ժամանցի մասին Ձեր
          պատկերացումները
        </h4>
        <div className="uplayAbiltiesCardFlex">
          <div className="uplayAbilitiesCards">
            <div className="uplayAbilitiesCard">
              <img
                className="uplayIcons"
                src="public/catchup_icon.svg"
                alt=""
              />
              <h3 className="abilitiesCardTitle">
                Հաղորդումները դիտեք
                <br /> Ձեզ հարմար ժամանակ
              </h3>
              <h3 className="abilitiesCardText">Catch-up մինչև 7 օր</h3>
            </div>

            <div className="uplayAbilitiesCard">
              <img
                className="uplayIcons"
                src="public/profile_icon.svg"
                alt=""
              />
              <h3 className="abilitiesCardTitle">
                1 բաժանորդագրություն 5 <br /> սարքավորում
              </h3>
              <h3 className="abilitiesCardText">
                Միևնույն օգտահաշվով մուտք գործեք
                <br />
                Uplay հարթակ 5 տարբեր
                <br /> սարքավորումներով
              </h3>
            </div>

            <div className="uplayAbilitiesCard">
              <img
                className="uplayIcons"
                src="public/content_icon.svg"
                alt=""
              />
              <h3 className="abilitiesCardTitle">Ճկուն փաթեթներ</h3>
              <h3 className="abilitiesCardText">
                Ընտրեք և վճարեք միայն Ձեր
                <br /> նախընտրած բովանդակության համար
              </h3>
            </div>

            <div className="uplayAbilitiesCard">
              <img className="uplayIcons" src="public/kids_icon.svg" alt="" />
              <h3 className="abilitiesCardTitle">
                Բովանդակության
                <br /> տարիքային
                <br /> վերահսկողություն
              </h3>
              <h3 className="abilitiesCardText">
                Ծնողական վերահսկողություն անվտանգ
                <br /> դիտման համար
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="availabelForAll">
        <div className="availabelCardPart1">
          <h1 className="availabelTitle">Հասանելի բոլորին</h1>
          <p className="availabelText">
            <b>Հարթակ, որտեղ բոլորը կարող են գտնել իրենցը</b>
          </p>
          <img className="users" src="public/user_icons.svg" alt="" />
        </div>
        <div className="availabelPart2">
          <ul>
            <li className="greenAndWhiteTextes">
              <span className="familyTextSpan">Բաց է</span> ինչպես Ucom, այնպես
              էլ ոչ Ucom <br />{" "}
              <span className="familyTextSpan"> բաժանորդների համար</span>
            </li>
            <li className="greenAndWhiteTextes">
              Արագ միացում և TV սարքի <br /> ակտիվացման{" "}
              <span className="familyTextSpan">պարզ գործընթաց</span>
            </li>
            <li className="greenAndWhiteTextes">
              <span className="familyTextSpan">Հասանելի է</span> ցանկացած
              ինտերնետ
              <br /> հասանելիության առկայության դեպքում
            </li>
          </ul>
        </div>
      </div>
      <div className="joinUsCards">
        <h1 className="joinUsTitle">Միացե՛ք մեզ</h1>
        <div className="joinUsCardsFlex">
          <div className="joinUsCard">
            <div className="joinUsCardPart1">
              <img className="user_icon" src="public/user_star.svg" alt="" />
              <h2 className="joinTitle">
                Արդեն օգտվո՞ւմ եք Ucom-ի թիվի ծառայությունից
              </h2>
              <p className="joinText">
                <b>
                  Ձեր հեռուստատեսային ծառայությունն ավտոմատ կերպով կթարմացվի
                  Uplay-ի: <br /> Ցանկանո՞ւմ եք բացահայտել ժամանցի նոր
                  հորիզոններ։ Ակտիվացրեք մեր <br /> ընդլայնված Uplay հարթակը:
                </b>
              </p>
            </div>
            <div className="joinUsCardPart2">
              <p className="joinText2">
                <ins>Միանալ</ins>
              </p>
            </div>
          </div>

          <div className="joinUsCard">
            <div className="joinUsCardPart1">
              <img className="user_icon" src="public/users.svg" alt="" />
              <h2 className="joinTitle">Եթե դեռ չեք միացել Uplay-ին</h2>
              <p className="joinText">
                <b>Ընտրեք Ձեր փաթեթը և վայելեք ժամանցային լավագույն հարթակը</b>
              </p>
            </div>
            <div className="joinUsCardPart2">
              <p className="joinText2">
                <ins>Միանալ</ins>
              </p>
            </div>
          </div>

          <div className="joinUsCard">
            <div className="joinUsCardPart1">
              <img
                className="user_icon"
                src="public/user_question.svg"
                alt=""
              />
              <h2 className="joinTitle">
                Ցանկանո՞ւմ եք ձեռք բերել թիվի սարքավորում՝
              </h2>
              <p className="joinText">
                <b>
                  <span className="bigSpan">Ունե՞ք այլ հարցեր՝</span> <br />{" "}
                  Լրացրեք Ձեր տվյալները և մենք կապ կհաստատենք Ձեզ հետ
                </b>
              </p>
            </div>
            <div className="joinUsCardPart2">
              <p className="joinText2">
                <ins>Միանալ</ins>
              </p>
            </div>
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
            src="https://www.youtube.com/embed/l3qaWb0cZf4"
            title="Uplay օգտագործողի ուղեցույց | Uplay user guide"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </div>
      <div className="howDwApp">
        <h1 className="howDwTitle">Ինչպե՞ս ներբեռնել</h1>
        <p className="howDwText">Ներբեռեք Uplay Armenia հավելվածը</p>
        <div className="appButtons">
          <div className="appBtn">
            <img className="appBtnImg1" src="public/play_market.svg" alt="" />
          </div>
          <div className="appBtn">
            <img className="appBtnImg2" src="public/app_store.svg" alt="" />
          </div>
        </div>
      </div>
      <div className="faqDiv">
        <div className="faqTitleDiv">
          <h1 className="faqTitle1">
            <b>Հաճախ տրվող հարցեր</b>
          </h1>
          <h3 className="faqTitle2">
            Լրացուցիչ հարցերի համար{" "}
            <b>
              <ins>Հետադարձ կապ</ins>
            </b>
          </h3>
        </div>
        <div className="faqCards">
          <div className="faqCard1">
            <p className="faqText">
              <b>
                Ինչպե՞ս սկսեմ օգտվել նոր թիվի և մեդիա հարթակից, եթե ունեմ գործող
                թիվի ծառայություն UCOM-ից։
              </b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard2">
            <p className="faqText">
              <b>
                Ի՞նչ պայմաններով է գործում բաժանորդագրությունը ֆիլմերին նոր թիվի
                և մեդիա հարթակում։
              </b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard1">
            <p className="faqText">
              <b>
                Հասանելի՞ են արդյոք թիվի ալիքները և Catch-up-ը նոր հարթակում։
              </b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard2">
            <p className="faqText">
              <b>Ինչպե՞ս օգտվեմ վահանակից նոր հարթակում։</b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard1">
            <p className="faqText">
              <b>Ինչպե՞ս ակտիվացնել Smart TV box սարքը։</b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard2">
            <p className="faqText">
              <b>Ինչպե՞ս Uplay-ում օգտվել YouTube հավելվածից։</b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard1">
            <p className="faqText">
              <b>Ինչպես ներբեռնել Uplay Armenia հավելվածը Android TV-ով</b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard2">
            <p className="faqText">
              <b>
                Ինչպես ներբեռնել Uplay Armenia հավելվածը Samsung Smart TV-ներով
                (2023 կամ ավելի նոր մոդելներ)
              </b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>

          <div className="faqCard1">
            <p className="faqText">
              <b>Ինչպես ներբեռնել Uplay Armenia հավելվածը LG Smart TV-ով</b>
            </p>
            <i class="fa-solid fa-angle-right"></i>
          </div>
        </div>
      </div>
      <footer>
        <div className="footerPart1">
          <div className="ftpt1Textes">
            <p className="callText">Զանգերի սպասարկում 24/7</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-phone greenIcon"></i>
              <p className="number">011 444 444, 444</p>
            </span>
            <p className="callText">
              Ucom ծառայությունների պայմանների և <br />
              սպասարկման վերաբերյալ կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope greenIcon"></i>
              <p className="number">444@ucom.am</p>
            </span>
            <p className="callText">
              Գլխամասային գրասենյակ ներկայացման <br />
              ենթակա բոլոր հարցերով կարող եք դիմել <br />
              հետևյալ էլ․ հասցեով՝
            </p>
            <span className="phoneNumberText">
              <i className="fa-regular fa-envelope greenIcon"></i>
              <p className="number">info@ucom.am</p>
            </span>
            <p className="callText">Մենք այստեղ ենք</p>
            <span className="phoneNumberText">
              <i className="fa-solid fa-location-dot greenIcon"></i>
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
          <div className="appsDiv">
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
              <img src="/blackIcon.png" alt="" className="iconsImgs" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
