let arr = [
  {
    team: 'MUMBAI INDIANS',
    img: 'url("mi.jpg")',
    c: 'url("hp.jpg")',
    winner: "mumbai indian has won the IPL 5 times"

  },
  {
    team: 'DELHI CAPITAL',
    img: 'url("dc.jpg")',
    c: 'url("ap.jpg")',
    winner: "delhi capitals has won the IPL 0 times"



  },
  {
    team: 'CHENNAI SUPER KINGS ',
    img: 'url("csk.jpg")',
    c: 'url("msd.jpg")',
    winner: "chennai super king has won the IPL 5 times"



  },
  {
    team: 'GUJRAT TITANS',
    img: 'url("gt.jpg")',
    c: 'url("sg.jpg")',
    winner: " gujrat titans has won the IPL 1 times"


  },
  {
    team: 'ROYAL CHALLLENGERS BANGLORE',
    img: 'url("rcb.jpg")',
    c: 'url("vk.jpg")',
    winner: "royal challengers banglore has won the IPL 1 times"


  },
  {
    team: 'LUCKNOW SUPER GIANTS',
    img: 'url("lsg.jpg")',
    c: 'url("rb.jpg")',
    winner: "  LUCKNOW SUPER GIANTS has won the IPL 0 times"


  }
  , {
    team: 'PUNJAB KINGS ',
    img: 'url("pbks.jpg")',
    c: 'url("si.jpg")',
    winner: "PUNJAB KINGS has won the IPL 0 times"



  }
  , {
    team: 'SUNRISES HYDERABAD ',
    img: 'url("srh.jpg")',
    c: 'url("pc.jpg")',

    winner: "SUNRISES HYDERABAD has won the IPL 2 times"


  },
  {
    team: 'RAJASTHAN ROYAL ',
    img: 'url("rr.jpg")',
    c: 'url("ss.jpg")',
    winner: "RAJASTHAN ROYAL has won the IPL 1 times"


  },
  {
    team: 'KOLKATA KNIGHT RIDERS  ',
    img: 'url("kkr.jpg")',
    c: 'url("ar.jpg")',
    winner: "KOLKATA KNIGHT RIDERS has won the IPL 3 times"

  }


];
let btn = document.querySelector('#btn');
let names = document.querySelector('#heading2');
let body = document.querySelector('body');
let times = document.querySelector ('#heading');


btn.addEventListener("click", function () {
  let random = arr[Math.floor(Math.random() * arr.length)]
  names.innerHTML = "";
 times.innerHTML = random.winner;
  body.style.backgroundImage = random.img;
  names.style.backgroundImage = random.c;
  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  names.style.backgroundSize = "cover";
  names.style.backgroundPosition = "center";


})