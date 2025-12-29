const bgColor = document.getElementsByClassName("body");

const line = document.getElementsByClassName("underline");
const line1 = document.getElementsByClassName("underline1");
const line2 = document.getElementsByClassName("underline2");
const line3 = document.getElementsByClassName("underline3");

const filter = document.getElementsByClassName("filter");

const navLine = document.getElementsByClassName("navLine");
const navLine1 = document.getElementsByClassName("navLine1");
const navLine2 = document.getElementsByClassName("navLine2");
const navLine3 = document.getElementsByClassName("navLine3");

const tri = document.getElementsByClassName("triangle");
const tri1 = document.getElementsByClassName("triangle1");
const tri2 = document.getElementsByClassName("triangle2");
const tri3 = document.getElementsByClassName("triangle3");

const nav = document.getElementsByClassName("nav");
const SM = document.getElementsByClassName("SM");
const SMW = document.getElementsByClassName("SMW");
const logo = document.getElementsByClassName("static");
const logoW = document.getElementsByClassName("staticW");
const logoGIF = document.getElementsByClassName("AKLogoGIF");
const logoGIFW = document.getElementsByClassName("AKLogoGIFW");

var typeColor = document.getElementsByClassName("type");
var homeColor = document.getElementsByClassName("home");
var homeMobileColor = document.getElementsByClassName("homeMobile");
var contactButtonColor = document.getElementsByClassName("contactButton");
var contactMobileColor = document.getElementsByClassName("contactMobile");
var aboutButtonColor = document.getElementsByClassName("aboutButton");

//Filter Selection
//Graphic Design
const GDproject1 = document.getElementsByClassName("GDproject1");
const GDproject2 = document.getElementsByClassName("GDproject2");
const GDproject3 = document.getElementsByClassName("GDproject3");
const GDproject4 = document.getElementsByClassName("GDproject4");
const GDproject5 = document.getElementsByClassName("GDproject5");
const GDproject6 = document.getElementsByClassName("GDproject6");
const GDproject7 = document.getElementsByClassName("GDproject7");
const GDproject8 = document.getElementsByClassName("GDproject8");
const GDproject9 = document.getElementsByClassName("GDproject9");
const GDproject10 = document.getElementsByClassName("GDproject10");
const GDproject11 = document.getElementsByClassName("GDproject11");

//Concept Art
const CAproject1 = document.getElementsByClassName("CAproject1");
const CAproject2 = document.getElementsByClassName("CAproject2");
const CAproject3 = document.getElementsByClassName("CAproject3");
const CAproject4 = document.getElementsByClassName("CAproject4");
const CAproject5 = document.getElementsByClassName("CAproject5");
const CAproject6 = document.getElementsByClassName("CAproject6");
const CAproject7 = document.getElementsByClassName("CAproject7");
const CAproject8 = document.getElementsByClassName("CAproject8");
const CAproject9 = document.getElementsByClassName("CAproject9");
const CAproject10 = document.getElementsByClassName("CAproject10");
const CAproject11 = document.getElementsByClassName("CAproject11");


// screen size check
var screenWidth = window.innerWidth || document.documentElement.clientWidth

var navSize = (screenWidth > 1000) ? '50px' : '26px';

var underLineSize = (screenWidth > 1000) ? '320px' : '168px';
var underLineSize1 = (screenWidth > 1000) ? '230px' : '120px';
var underLineSize2 = (screenWidth > 1000) ? '160px' : '80px';

//onClick Function//

// const navContainer = document.getElementsByClassName("nav");
const navCont = document.querySelector('.nav');
var navOpacity = navCont.style.opacity;

function navButton() {
    if(navOpacity === '1') {
        navCont.style.opacity = "0"
        navOpacity = navCont.style.opacity;
        document.getElementById("navButton").style.transform = "rotate(0deg)"
        document.getElementById("navButton").style.left = "2%"
        document.getElementById("nav").style.zIndex = "0"
        document.getElementById("navBackgroundBlur").style.marginLeft = "-800px"
        document.getElementById("logoImg").style.opacity = "0"
        
    }
    
    else if(navOpacity === '0')  {
        navCont.style.opacity = "1"
        navOpacity = navCont.style.opacity;
        document.getElementById("nav").style.zIndex = "200"
        document.getElementById("navButton").style.left = "40%"
        document.getElementById("navButton").style.transform = "rotate(180deg)"
        document.getElementById("navBackgroundBlur").style.marginLeft = "0px"
        document.getElementById("logoImg").style.opacity = "1"
    }
}

function navButtonMobile() {
    if(navOpacity === '1') {
        navCont.style.opacity = "0"
        navOpacity = navCont.style.opacity;
        document.getElementById("navButtonMobile").style.transform = "rotate(90deg)"
        document.getElementById("navButtonMobile").style.top = "20px"
        document.getElementById("nav").style.zIndex = "0"
        document.getElementById("logoImg").style.opacity = "0"

        document.getElementById("navButtonMobileCloseTxt").style.opacity = "0"
        document.getElementById("navButtonMobileCloseTxt").style.top = "35px"
    }
    
    else if(navOpacity === '0')  {
        navCont.style.opacity = "1"
        navOpacity = navCont.style.opacity;
        document.getElementById("nav").style.zIndex = "200"
        document.getElementById("navButtonMobile").style.transform = "rotate(270deg)"
        document.getElementById("navButtonMobile").style.top = "440px"
        document.getElementById("nav").style.zIndex = "900"

        document.getElementById("logoImg").style.opacity = "1"

        document.getElementById("navButtonMobileCloseTxt").style.opacity = "1"
        document.getElementById("navButtonMobileCloseTxt").style.top = "465px"
        
    }
}

function homeFun() {
    // document.getElementById("carousel").style.opacity = "1"
    // document.getElementById("carousel").style.display = "flex"
    // document.getElementById("nextBtn").style.display = "flex"
    // document.getElementById("prevBtn").style.display = "flex"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "flex"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(7, 7, 7)"
    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

    document.getElementById("backgroundImage").style.opacity = "1"
    document.getElementById("navBackgroundBlur").style.opacity = "1"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""


    bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
    line[0].style.backgroundColor = "rgb(7, 7, 7)"
    line1[0].style.backgroundColor = "rgb(7, 7, 7)"
    line2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

    navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

    tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

    // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"

    logo[0].style.display = "block"
    logoW[0].style.display = "none"
    document.getElementById("AKLogoGIF").style.display = "block"
    document.getElementById("AKLogoGIFW").style.display = "none"

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "inline"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "none"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
    }


    // document.getElementById("GDproject1ProcessPage").style.opacity = "0%"
    // document.getElementById("GDbody1").style.top = ""
    // document.getElementById("GDbody2").style.top = ""
    // document.getElementById("GDbody3").style.top = ""
    // document.getElementById("GDbody4").style.top = ""
    // document.getElementById("GDbody5").style.top = ""
    // document.getElementById("GDbody6").style.top = ""
    // document.getElementById("GDbody7").style.top = ""
    // document.getElementById("GDbody8").style.top = ""

    // document.getElementById("CAbody1").style.top = ""
    // document.getElementById("CAbody2").style.top = ""
    // document.getElementById("CAbody3").style.top = ""
    // document.getElementById("CAbody4").style.top = ""
    // document.getElementById("CAbody5").style.top = ""
    // document.getElementById("CAbody6").style.top = ""
    // document.getElementById("CAbody7").style.top = ""
    // document.getElementById("CAbody8").style.top = ""


    document.getElementById("nav").style.display = "none"

    document.getElementById("backButton1").style.opacity = "0"
    document.getElementById("nav").style.display = ""
    document.getElementById("CAgallery").style.display = "flex"
    document.getElementById("GDgallery").style.display = "flex"
}

function homeMobileFun() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "none"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    // document.getElementById("aboutPage").style.marginTop = "-4500px"
    // document.getElementById("aboutPage").style.opacity = "0"
    // document.getElementById("aboutPage").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"


    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""


    bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
    line[0].style.backgroundColor = "rgb(7, 7, 7)"
    line1[0].style.backgroundColor = "rgb(7, 7, 7)"
    line2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

    navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

    tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

    // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"

    logo[0].style.display = "block"
    logoW[0].style.display = "none"
    document.getElementById("AKLogoGIF").style.display = "block"
    document.getElementById("AKLogoGIFW").style.display = "none"

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "inline"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "none"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
    }
}

// function aboutFun() {

//     document.getElementById("contactPage").style.marginTop = "-4500px"
//     document.getElementById("contactPage").style.opacity = "0"
//     document.getElementById("contactPage").style.display = "hidden"

//     document.getElementById("aboutPage").style.marginTop = "0px"
//     document.getElementById("aboutPage").style.opacity = "1"
//     document.getElementById("aboutPage").style.display = "flex"

//     document.getElementById("GDgallery").style.marginTop = "-4500px"
//     document.getElementById("GDgallery").style.opacity = "0"
//     document.getElementById("GDgallery").style.display = "hidden"

//     document.getElementById("CAgallery").style.marginTop = "-4500px"
//     document.getElementById("CAgallery").style.opacity = "0"
//     document.getElementById("CAgallery").style.display = "hidden"

//     document.getElementById("Jgallery").style.marginTop = "-4500px"
//     document.getElementById("Jgallery").style.opacity = "0"
//     document.getElementById("Jgallery").style.display = "hidden"

//     document.getElementById("navButton").style.display = "flex"
//     document.getElementById("navButton").style.borderLeft = "20px solid rgb(7, 7, 7)"

//     document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
//     document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

//     document.getElementById("backgroundImage").style.opacity = "1"
//     document.getElementById("navBackgroundBlur").style.opacity = "1"

//     // Nav Background Color
//     document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

//     // Keep Open
//     document.getElementById("GD1").style.fontSize = ""
//     document.getElementById("GD1").style.filter = ""
//     document.getElementById("underline").style.filter = ""
//     document.getElementById("underline").style.width = ""
    
//     document.getElementById("CA1").style.fontSize = ""
//     document.getElementById("CA1").style.filter = ""
//     document.getElementById("underline1").style.filter = ""
//     document.getElementById("underline1").style.width = ""

//     document.getElementById("I1").style.fontSize = ""
//     document.getElementById("I1").style.filter = ""
//     document.getElementById("underline2").style.filter = ""
//     document.getElementById("underline2").style.width = ""

//     bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
//     line[0].style.backgroundColor = "rgb(7, 7, 7)"
//     line1[0].style.backgroundColor = "rgb(7, 7, 7)"
//     line2[0].style.backgroundColor = "rgb(7, 7, 7)"
//     // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

//     navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
//     navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
//     navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
//     // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

//     tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

//     // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"
    
//     logo[0].style.display = "block"
//     logoW[0].style.display = "none"

//     for (var i = 0, len = SM.length; i < len; i++) {
//         SM[i].style.display = "inline"
//     }

//     for (var i = 0, len = SMW.length; i < len; i++) {
//         SMW[i].style.display = "none"
//     }

//     for (var i = 0, len = typeColor.length; i < len; i++) {
//         typeColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = homeColor.length; i < len; i++) {
//         homeColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = homeMobileColor.length; i < len; i++) {
//         homeMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = contactButtonColor.length; i < len; i++) {
//         contactButtonColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = contactMobileColor.length; i < len; i++) {
//         contactMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
//         aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = aboutMobileColor.length; i < len; i++) {
//         aboutMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }
// }

// function aboutMobileFun() {
//     // document.getElementById("carousel").style.opacity = "0"
//     // document.getElementById("carousel").style.display = "hidden"
//     // document.getElementById("nextBtn").style.display = "none"
//     // document.getElementById("prevBtn").style.display = "none"

//     document.getElementById("contactPage").style.marginTop = "-4500px"
//     document.getElementById("contactPage").style.opacity = "0"
//     document.getElementById("contactPage").style.display = "hidden"

//     document.getElementById("aboutPage").style.marginTop = "0px"
//     document.getElementById("aboutPage").style.opacity = "1"
//     document.getElementById("aboutPage").style.display = "flex"

//     document.getElementById("GDgallery").style.marginTop = "-4500px"
//     document.getElementById("GDgallery").style.opacity = "0"
//     document.getElementById("GDgallery").style.display = "hidden"

//     document.getElementById("CAgallery").style.marginTop = "-4500px"
//     document.getElementById("CAgallery").style.opacity = "0"
//     document.getElementById("CAgallery").style.display = "hidden"

//     document.getElementById("Jgallery").style.marginTop = "-4500px"
//     document.getElementById("Jgallery").style.opacity = "0"
//     document.getElementById("Jgallery").style.display = "hidden"

//     // document.getElementById("PEgallery").style.marginTop = "-4500px"
//     // document.getElementById("PEgallery").style.opacity = "0"
//     // document.getElementById("PEgallery").style.display = "hidden"

//     document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
//     document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

//     // Nav Background Color
//     document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

//     // Keep Open
//     document.getElementById("GD1").style.fontSize = ""
//     document.getElementById("GD1").style.filter = ""
//     document.getElementById("underline").style.filter = ""
//     document.getElementById("underline").style.width = ""
    
//     document.getElementById("CA1").style.fontSize = ""
//     document.getElementById("CA1").style.filter = ""
//     document.getElementById("underline1").style.filter = ""
//     document.getElementById("underline1").style.width = ""

//     document.getElementById("I1").style.fontSize = ""
//     document.getElementById("I1").style.filter = ""
//     document.getElementById("underline2").style.filter = ""
//     document.getElementById("underline2").style.width = ""

//     bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
//     line[0].style.backgroundColor = "rgb(7, 7, 7)"
//     line1[0].style.backgroundColor = "rgb(7, 7, 7)"
//     line2[0].style.backgroundColor = "rgb(7, 7, 7)"
//     // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

//     navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
//     navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
//     navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
//     // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

//     tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
//     // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

//     // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"

//     logo[0].style.display = "block"
//     logoW[0].style.display = "none"


//     for (var i = 0, len = SM.length; i < len; i++) {
//         SM[i].style.display = "inline"
//     }

//     for (var i = 0, len = SMW.length; i < len; i++) {
//         SMW[i].style.display = "none"
//     }

//     for (var i = 0, len = typeColor.length; i < len; i++) {
//         typeColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = homeColor.length; i < len; i++) {
//         homeColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = homeMobileColor.length; i < len; i++) {
//         homeMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = contactButtonColor.length; i < len; i++) {
//         contactButtonColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = contactMobileColor.length; i < len; i++) {
//         contactMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
//         aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
//     }

//     for (var i = 0, len = aboutMobileColor.length; i < len; i++) {
//         aboutMobileColor[i].style.color = "rgb(7, 7, 7)"
//     }
// }


function contactFun() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("contactPage").style.marginTop = "0px"
    document.getElementById("contactPage").style.opacity = "1"
    document.getElementById("contactPage").style.display = "flex"

    // document.getElementById("aboutPage").style.marginTop = "-4500px"
    // document.getElementById("aboutPage").style.opacity = "0"
    // document.getElementById("aboutPage").style.display = "hidden"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("navButton").style.display = "flex"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(7, 7, 7)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

    document.getElementById("backgroundImage").style.opacity = "1"
    document.getElementById("navBackgroundBlur").style.opacity = "1"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
    line[0].style.backgroundColor = "rgb(7, 7, 7)"
    line1[0].style.backgroundColor = "rgb(7, 7, 7)"
    line2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

    navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

    tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

    // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"
    
    logo[0].style.display = "block"
    logoW[0].style.display = "none"
    document.getElementById("AKLogoGIF").style.display = "block"
    document.getElementById("AKLogoGIFW").style.display = "none"

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "inline"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "none"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
    }
}

function contactMobileFun() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("contactPage").style.marginTop = "0px"
    document.getElementById("contactPage").style.opacity = "1"
    document.getElementById("contactPage").style.display = "flex"

    // document.getElementById("aboutPage").style.marginTop = "-4500px"
    // document.getElementById("aboutPage").style.opacity = "0"
    // document.getElementById("aboutPage").style.display = "hidden"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(7, 7, 7)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(7, 7, 7)"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(242, 242, 242)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(242, 242, 242)"
    line[0].style.backgroundColor = "rgb(7, 7, 7)"
    line1[0].style.backgroundColor = "rgb(7, 7, 7)"
    line2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // line3[0].style.backgroundColor = "rgb(7, 7, 7)"

    navLine[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine1[0].style.backgroundColor = "rgb(7, 7, 7)"
    navLine2[0].style.backgroundColor = "rgb(7, 7, 7)"
    // navLine3[0].style.backgroundColor = "rgb(7, 7, 7)"

    tri[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri1[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    tri2[0].style.borderLeft = "10px solid rgb(7, 7, 7)"
    // tri3[0].style.borderLeft = "10px solid rgb(7, 7, 7)"

    // nav[0].style.backgroundColor = "rgb(242, 242, 242, 0.476)"

    logo[0].style.display = "block"
    logoW[0].style.display = "none"
    document.getElementById("AKLogoGIF").style.display = "block"
    document.getElementById("AKLogoGIFW").style.display = "none"


    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "inline"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "none"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(7, 7, 7)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(7, 7, 7)"
    }
}


function graphicDesign() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"


    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"


    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    // for (var i = 0, len = aboutMobileColor.length; i < len; i++) {
    //     aboutMobileColor[i].style.color = "rgb(242, 242, 242)"
    // }

    GDproject1[0].style.display = "flex"
    GDproject2[0].style.display = "flex"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "flex"
    GDproject5[0].style.display = "flex"
    GDproject6[0].style.display = "flex"
    GDproject7[0].style.display = "flex"
    GDproject8[0].style.display = "flex"
    // GDproject9[0].style.display = "flex"
    // GDproject10[0].style.display = "flex"
    // GDproject11[0].style.display = "flex"
}

// Process Pages

//Graphic Design
// function GDproject1process() {
//     document.getElementById("GDproject1ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = "0px"
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject2process() {
//     document.getElementById("GDproject2ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = "0px"
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject3process() {
//     document.getElementById("GDproject3ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = "0px"
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject4process() {
//     document.getElementById("GDproject4ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = "0px"
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject5process() {
//     document.getElementById("GDproject5ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = "0px"
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject6process() {
//     document.getElementById("GDproject6ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = "0px"
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject7process() {
//     document.getElementById("GDproject7ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = "0px"
//     document.getElementById("GDbody8").style.top = ""
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function GDproject8process() {
//     document.getElementById("GDproject8ProcessPage").style.opacity = "100%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = "0px"
//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("GDgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }


//Concept Art
// function CAproject1process() {
//     document.getElementById("CAproject1ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = "0px"
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject2process() {
//     document.getElementById("CAproject2ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = "0px"
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject3process() {
//     document.getElementById("CAproject3ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = "0px"
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject4process() {
//     document.getElementById("CAproject4ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = "0px"
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject5process() {
//     document.getElementById("CAproject5ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = "0px"
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject6process() {
//     document.getElementById("CAproject6ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = "0px"
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// function CAproject7process() {
//     document.getElementById("CAproject7ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = "0px"
//     document.getElementById("CAbody8").style.top = ""

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }
// 8
// function CAproject8process() {
//     document.getElementById("CAproject8ProcessPage").style.opacity = "100%"
//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = "0px"

//     document.getElementById("backButton1").style.opacity = "1"
//     document.getElementById("nav").style.display = "none"
//     document.getElementById("CAgallery").style.display = "none"
//     window.scrollTo(0, 0);
// }

// //Back Button
// function backButton1() {
//     document.getElementById("GDproject1ProcessPage").style.opacity = "0%"
//     document.getElementById("GDbody1").style.top = ""
//     document.getElementById("GDbody2").style.top = ""
//     document.getElementById("GDbody3").style.top = ""
//     document.getElementById("GDbody4").style.top = ""
//     document.getElementById("GDbody5").style.top = ""
//     document.getElementById("GDbody6").style.top = ""
//     document.getElementById("GDbody7").style.top = ""
//     document.getElementById("GDbody8").style.top = ""

//     document.getElementById("CAbody1").style.top = ""
//     document.getElementById("CAbody2").style.top = ""
//     document.getElementById("CAbody3").style.top = ""
//     document.getElementById("CAbody4").style.top = ""
//     document.getElementById("CAbody5").style.top = ""
//     document.getElementById("CAbody6").style.top = ""
//     document.getElementById("CAbody7").style.top = ""
//     document.getElementById("CAbody8").style.top = ""


//     document.getElementById("nav").style.display = "none"

//     document.getElementById("backButton1").style.opacity = "0"
//     document.getElementById("nav").style.display = ""
//     document.getElementById("CAgallery").style.display = "flex"
//     document.getElementById("GDgallery").style.display = "flex"
// }











function illustration() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("CAgallery").style.marginTop = "0px"
    document.getElementById("CAgallery").style.opacity = "1"
    document.getElementById("CAgallery").style.display = "flex"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    // document.getElementById("aboutPage").style.marginTop = "-4500px"
    // document.getElementById("aboutPage").style.opacity = "0"
    // document.getElementById("aboutPage").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = navSize;
    document.getElementById("CA1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.width = underLineSize1;

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    // CAproject1[0].style.display = "flex"
    CAproject2[0].style.display = "flex"
    CAproject3[0].style.display = "flex"
    CAproject4[0].style.display = "flex"
    CAproject5[0].style.display = "flex"
    CAproject6[0].style.display = "flex"
    CAproject7[0].style.display = "flex"
    CAproject8[0].style.display = "flex"
    // CAproject9[0].style.display = "flex"
    // CAproject10[0].style.display = "flex"
}

function temp() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("Jgallery").style.marginTop = "0px"
    document.getElementById("Jgallery").style.opacity = "1"
    document.getElementById("Jgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    // document.getElementById("aboutPage").style.marginTop = "-4500px"
    // document.getElementById("aboutPage").style.opacity = "0"
    // document.getElementById("aboutPage").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = navSize;
    document.getElementById("I1").style.filter = "blur(0px)"
    document.getElementById("underline2").style.filter = "blur(0px)"
    document.getElementById("underline2").style.width = underLineSize2;

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


}

// function photoEditing() {
//     // document.getElementById("carousel").style.opacity = "0"
//     // document.getElementById("carousel").style.display = "hidden"
//     // document.getElementById("nextBtn").style.display = "none"
//     // document.getElementById("prevBtn").style.display = "none"

//     document.getElementById("PEgallery").style.marginTop = "0px"
//     document.getElementById("PEgallery").style.opacity = "1"
//     document.getElementById("PEgallery").style.display = "flex"

//     document.getElementById("Jgallery").style.marginTop = "-4500px"
//     document.getElementById("Jgallery").style.opacity = "0"
//     document.getElementById("Jgallery").style.display = "hidden"

//     document.getElementById("CAgallery").style.marginTop = "-4500px"
//     document.getElementById("CAgallery").style.opacity = "0"
//     document.getElementById("CAgallery").style.display = "hidden"

//     document.getElementById("GDgallery").style.marginTop = "-4500px"
//     document.getElementById("GDgallery").style.opacity = "0"
//     document.getElementById("GDgallery").style.display = "hidden"

//     document.getElementById("aboutPage").style.marginTop = "-4500px"
//     document.getElementById("aboutPage").style.opacity = "0"
//     document.getElementById("aboutPage").style.display = "hidden"

//     document.getElementById("navButton").style.display = "none"
//     document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"
//     document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
//     document.getElementById("backgroundImage").style.opacity = "0"
//     document.getElementById("navBackgroundBlur").style.opacity = "0"

//     bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
//     line[0].style.backgroundColor = "rgb(242, 242, 242)"
//     line1[0].style.backgroundColor = "rgb(242, 242, 242)"
//     line2[0].style.backgroundColor = "rgb(242, 242, 242)"
//     line3[0].style.backgroundColor = "rgb(242, 242, 242)"

//     navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
//     navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
//     navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
//     navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

//     tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
//     tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
//     tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
//     tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    

//     for (var i = 0, len = typeColor.length; i < len; i++) {
//         typeColor[i].style.color = "rgb(242, 242, 242)"
//     }

//     for (var i = 0, len = homeColor.length; i < len; i++) {
//         homeColor[i].style.color = "rgb(242, 242, 242)"
        
//     }

//     for (var i = 0, len = homeMobileColor.length; i < len; i++) {
//         homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
//     }

//     for (var i = 0, len = contactButtonColor.length; i < len; i++) {
//         contactButtonColor[i].style.color = "rgb(242, 242, 242)"
//     }

//     for (var i = 0, len = contactMobileColor.length; i < len; i++) {
//         contactMobileColor[i].style.color = "rgb(242, 242, 242)"
//     }

// }


//Filter Selection

function GDFilter1() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


    //Illustration
    GDproject1[0].style.display = "flex"
    GDproject2[0].style.display = "flex"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "none"
    GDproject5[0].style.display = "none"
    GDproject6[0].style.display = "none"
    GDproject7[0].style.display = "none"
    GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "none"
    // GDproject10[0].style.display = "none"
    // GDproject11[0].style.display = "none"

}

function GDFilter2() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"


    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    // Home Color Change

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


    //Identity
    GDproject1[0].style.display = "none"
    GDproject2[0].style.display = "none"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "flex"
    GDproject5[0].style.display = "flex"
    GDproject6[0].style.display = "none"
    GDproject7[0].style.display = "flex"
    GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "none"
    // GDproject10[0].style.display = "none"
    // GDproject11[0].style.display = "none"

}

function GDFilter3() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    
    //Editorial
    GDproject1[0].style.display = "none"
    GDproject2[0].style.display = "flex"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "none"
    GDproject5[0].style.display = "none"
    GDproject6[0].style.display = "flex"
    GDproject7[0].style.display = "flex"
    GDproject8[0].style.display = "none"
    // GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "flex"
    // GDproject10[0].style.display = "none"
    // GDproject11[0].style.display = "none"

}

function GDFilter4() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"


    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    //Web
    GDproject1[0].style.display = "none"
    GDproject2[0].style.display = "none"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "none"
    GDproject5[0].style.display = "none"
    GDproject6[0].style.display = "none"
    GDproject7[0].style.display = "none"
    GDproject8[0].style.display = "none"
    // GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "none"
    // GDproject10[0].style.display = "flex"
    // GDproject11[0].style.display = "none"

}

function GDFilter5() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


    //Packaging
    GDproject1[0].style.display = "flex"
    GDproject2[0].style.display = "none"
    GDproject3[0].style.display = "flex"
    GDproject4[0].style.display = "flex"
    GDproject5[0].style.display = "flex"
    GDproject6[0].style.display = "none"
    GDproject7[0].style.display = "none"
    GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "none"
    // GDproject10[0].style.display = "none"
    // GDproject11[0].style.display = "none"

}

function GDFilter6() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("GDgallery").style.marginTop = "0px"
    document.getElementById("GDgallery").style.opacity = "1"
    document.getElementById("GDgallery").style.display = "flex"

    document.getElementById("CAgallery").style.marginTop = "-4500px"
    document.getElementById("CAgallery").style.opacity = "0"
    document.getElementById("CAgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = navSize;
    document.getElementById("GD1").style.filter = "blur(0px)"
    document.getElementById("underline").style.filter = "blur(0px)"
    document.getElementById("underline").style.width = underLineSize;
    
    document.getElementById("CA1").style.fontSize = ""
    document.getElementById("CA1").style.filter = ""
    document.getElementById("underline1").style.filter = ""
    document.getElementById("underline1").style.width = ""

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


    //Video
    GDproject1[0].style.display = "none"
    GDproject2[0].style.display = "none"
    GDproject3[0].style.display = "none"
    GDproject4[0].style.display = "none"
    GDproject5[0].style.display = "flex"
    GDproject6[0].style.display = "none"
    GDproject7[0].style.display = "none"
    GDproject8[0].style.display = "none"
    // GDproject9[0].style.display = "none"
    // GDproject10[0].style.display = "none"
    // GDproject11[0].style.display = "none"

}

function CAFilter1() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("CAgallery").style.marginTop = "0px"
    document.getElementById("CAgallery").style.opacity = "1"
    document.getElementById("CAgallery").style.display = "flex"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = navSize;
    document.getElementById("CA1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.width = underLineSize1;

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    

    // Logo switch

    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

    // Social Media Color Change

    for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    // CAproject1[0].style.display = "flex"
    CAproject2[0].style.display = "none"
    CAproject3[0].style.display = "flex"
    CAproject4[0].style.display = "flex"
    CAproject5[0].style.display = "none"
    CAproject6[0].style.display = "flex"
    CAproject7[0].style.display = "flex"
    CAproject8[0].style.display = "none"
    // CAproject9[0].style.display = "none"
    // CAproject10[0].style.display = "none"
    // CAproject11[0].style.display = "none"
}

function CAFilter2() {
    // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("CAgallery").style.marginTop = "0px"
    document.getElementById("CAgallery").style.opacity = "1"
    document.getElementById("CAgallery").style.display = "flex"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = navSize;
    document.getElementById("CA1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.width = underLineSize1;

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

     // Social Media Color Change

     for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }
    
    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    // CAproject1[0].style.display = "none"
    CAproject2[0].style.display = "flex"
    CAproject3[0].style.display = "none"
    CAproject4[0].style.display = "none"
    CAproject5[0].style.display = "flex"
    CAproject6[0].style.display = "none"
    CAproject7[0].style.display = "none"
    CAproject8[0].style.display = "flex"
    // CAproject9[0].style.display = "none"
    // CAproject10[0].style.display = "none"
    // CAproject11[0].style.display = "none"
}

function CAFilter3() {
        // document.getElementById("carousel").style.opacity = "0"
    // document.getElementById("carousel").style.display = "hidden"
    // document.getElementById("nextBtn").style.display = "none"
    // document.getElementById("prevBtn").style.display = "none"

    document.getElementById("CAgallery").style.marginTop = "0px"
    document.getElementById("CAgallery").style.opacity = "1"
    document.getElementById("CAgallery").style.display = "flex"

    document.getElementById("GDgallery").style.marginTop = "-4500px"
    document.getElementById("GDgallery").style.opacity = "0"
    document.getElementById("GDgallery").style.display = "hidden"

    document.getElementById("Jgallery").style.marginTop = "-4500px"
    document.getElementById("Jgallery").style.opacity = "0"
    document.getElementById("Jgallery").style.display = "hidden"

    // document.getElementById("PEgallery").style.marginTop = "-4500px"
    // document.getElementById("PEgallery").style.opacity = "0"
    // document.getElementById("PEgallery").style.display = "hidden"

    document.getElementById("contactPage").style.marginTop = "-4500px"
    document.getElementById("contactPage").style.opacity = "0"
    document.getElementById("contactPage").style.display = "hidden"

    document.getElementById("navButton").style.display = "none"
    document.getElementById("navButton").style.borderLeft = "20px solid rgb(242, 242, 242)"

    document.getElementById("navButtonMobile").style.borderLeft = "20px solid rgb(242, 242, 242)"
    document.getElementById("navButtonMobileCloseTxt").style.color = "rgb(242, 242, 242)"

    document.getElementById("backgroundImage").style.opacity = "0"
    document.getElementById("navBackgroundBlur").style.opacity = "0"

    // Nav Background Color
    document.getElementById("nav").style.backgroundColor = "rgb(7, 7, 7)"

    // Keep Open
    document.getElementById("GD1").style.fontSize = ""
    document.getElementById("GD1").style.filter = ""
    document.getElementById("underline").style.filter = ""
    document.getElementById("underline").style.width = ""
    
    document.getElementById("CA1").style.fontSize = navSize;
    document.getElementById("CA1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.filter = "blur(0px)"
    document.getElementById("underline1").style.width = underLineSize1;

    document.getElementById("I1").style.fontSize = ""
    document.getElementById("I1").style.filter = ""
    document.getElementById("underline2").style.filter = ""
    document.getElementById("underline2").style.width = ""

    bgColor[0].style.backgroundColor = "rgb(7, 7, 7)"
    line[0].style.backgroundColor = "rgb(242, 242, 242)"
    line1[0].style.backgroundColor = "rgb(242, 242, 242)"
    line2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // line3[0].style.backgroundColor = "rgb(242, 242, 242)"

    navLine[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine1[0].style.backgroundColor = "rgb(242, 242, 242)"
    navLine2[0].style.backgroundColor = "rgb(242, 242, 242)"
    // navLine3[0].style.backgroundColor = "rgb(242, 242, 242)"

    tri[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri1[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    tri2[0].style.borderLeft = "10px solid rgb(242, 242, 242)"
    // tri3[0].style.borderLeft = "10px solid rgb(242, 242, 242)"

    // nav[0].style.backgroundColor = "rgb(7, 7, 7, 0.476)"

    // Logo switch
    logo[0].style.display = "none"
    logoW[0].style.display = "block"
    document.getElementById("AKLogoGIF").style.display = "none"
    document.getElementById("AKLogoGIFW").style.display = "block"

     // Social Media Color Change

     for (var i = 0, len = SM.length; i < len; i++) {
        SM[i].style.display = "none"
    }

    for (var i = 0, len = SMW.length; i < len; i++) {
        SMW[i].style.display = "inline"
    }

    for (var i = 0, len = typeColor.length; i < len; i++) {
        typeColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = homeColor.length; i < len; i++) {
        homeColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = homeMobileColor.length; i < len; i++) {
        homeMobileColor[i].style.color = "rgb(242, 242, 242)"
        
    }

    for (var i = 0, len = contactButtonColor.length; i < len; i++) {
        contactButtonColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = contactMobileColor.length; i < len; i++) {
        contactMobileColor[i].style.color = "rgb(242, 242, 242)"
    }

    for (var i = 0, len = aboutButtonColor.length; i < len; i++) {
        aboutButtonColor[i].style.color = "rgb(242, 242, 242)"
    }


    // CAproject1[0].style.display = "none"
    CAproject2[0].style.display = "none"
    CAproject3[0].style.display = "none"
    CAproject4[0].style.display = "none"
    CAproject5[0].style.display = "none"
    CAproject6[0].style.display = "none"
    CAproject7[0].style.display = "none"
    CAproject8[0].style.display = "flex"
    // CAproject9[0].style.display = "none"
    // CAproject10[0].style.display = "none"
    // CAproject11[0].style.display = "none"
}






//Graphic Design Project Process





// Smooth Scrolling
// const body = document.body,
//                 scrollWrap = document.getElementsByClassName("wrapper")[0],
//                 height = scrollWrap.getBoundingClientRect().height - 1,
//                 speed = 0.04;

//             var offset = 0;

//             body.style.height = Math.floor(height) + "px";

//             function smoothScroll() {
//                 offset += (window.pageYOffset - offset) * speed;

//                 var scroll = "translateY(-" + offset + "px) translateZ(0)";
//                 scrollWrap.style.transform = scroll;

//                 callScroll = requestAnimationFrame(smoothScroll);
//             }

//             smoothScroll();


            