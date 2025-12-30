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
            <i class="fa-solid fa-phone icon"></i>
            <p className="phoneNumberText">444 | 011 444 444</p>
          </div>
          <div className="help">
            <i class="fa-solid fa-question"></i>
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
    </>
  );
}

export default App;
