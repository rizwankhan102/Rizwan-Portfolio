gsap.from("#logo1", {
    y: -300,
    duration: 1,
})

gsap.from("ul li", {
    y: -300,
    duration:2,
    stagger: 0.5,
})

gsap.from("#title", {
    x: -200,
    opacity:0,
    duration:1,
})

gsap.from("#para1, #link-icons , #btn-parent", {
    // x: -70,
    opacity: 0,
    scale: 0.5,
    duration: 2,
    delay:0.6
})
gsap.from("#home-img", {
    x: 70,
    opacity: 0,
    scale: 0.5,
    duration: 2,
    delay: 0.6,
   
})

// Education

gsap.to(".timeline", {
    "--line-height": "100%",
    // duration:5,
    scrollTrigger: {
        trigger: ".timeline",
        // markers: true,
        start: "top 85%",
        end : "top 65%",
        scrub: 5,
        // pin:true
    }
})
gsap.from(".container", {
    y: -30,
    opacity: 0,
    duration:5,
     stagger:1,
    scrollTrigger: {
        trigger: ".timeline",
        // markers: true,
        start: "top 85%",
        end : "top 65%",
        scrub:5
    }
})



// Services Animate

let sr = gsap.timeline()
sr.from("#service-parent1", {
    opacity: 0,
    duration:2,
    y: 150,
    scrollTrigger: {
        trigger: "#service-parent1",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 80%",
        scrub:5
    }
})
sr.from("#service-parent2", {
    opacity: 0,
    duration:2,
    y: 150,
    scrollTrigger: {
        trigger: "#service-parent2",
        scroller: "body",
        // markers: true,
        start: "top 90%",
        end: "top 75%",
        scrub: 5,
    
    }
})


// Websites

let web = gsap.timeline()

web.from(".w1", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w1",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})
web.from(".w2", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w2",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})
web.from(".w3", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w3",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})
web.from(".w4", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w4",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})
web.from(".w5", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w5",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})
web.from(".w6", {
    opacity: 0,
    y: 150,
    duration: 2,
    scrollTrigger: {
        trigger: ".w6",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 80%",
        scrub:5
    }
})

// testinomials

let ts = gsap.timeline()

gsap.from('.testi-child', {
    y: 150,
    opacity: 0,
    duration: 1.2,
    // delay:1,
    stagger: 0.6,
    scrollTrigger: {
        trigger: ".testi-child",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end:"top 80%",
        scrub:5
    }
})

gsap.from('.testi-child img', {
    y: -200,
    opacity: 0,
    // duration:1,
    delay: 1,
    stagger:0.3,
    scrollTrigger: {
        trigger: ".testi-child",
        scroller: "body",
        // markers: true,
        start: "top 85%",
        end: "top 75%",
        scrub:5
    }
})


// Contact US

    // let con = gsap.timeline()

gsap.from('.inp1', {
    x: -50,
    opacity: 0,
    duration: 1.4,
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".inp1",
        scroller: "body",
        // markers: true,
        start: "top 95%",
        // end: "top 83%",
        // scrub:5
    }
    
})
gsap.from('.inp2', {
    x: 50,
    opacity: 0,
    duration: 1.4,
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".inp2",
        scroller: "body",
        // markers: true,
        start: "top 95%",
        // end: "top 83%",
        // scrub:5
    }
    
})

// gsap.from('#contact-icons a', {
//     y: 20,
//     opacity: 0,
//     duration: 0.3,
//     stagger: 0.2,
//     scrollTrigger: {
//         trigger: "#contact-icons",
//         scroller: "body",
//         // markers: true,
//         start: "top 95%",
//         end: "top 90%",
//         scrub:5
//     }
    
// })


// nav 2

var menu = document.querySelector('#nav i')
var close = document.querySelector('#full i')
// var closenav = document.querySelectorAll("#full")
// var body = document.querySelector("body")

var tl = gsap.timeline({ paused: true });
tl.to("#full", {
  right: 0,
  duration: 0.5,
});
tl.from("#full i", {
  opacity: 0,
});
tl.from("#full li", {
  x: 150,
  duration: 0.5,
  stagger: 0.3,
  opacity: 0,
});

// tl.pause()  //dono tariko se ho jata ha.

menu.addEventListener("click", function () {
    tl.play()
})
close.addEventListener("click", function () {
    tl.reverse()
})
// closenav.addEventListener("click", function (a) {
//     if (a.target.value == element) {
//         tl.forEach(element => {
//             element.reverse()
//         });
//     }
// })
// body.addEventListener("click", function () {
//     tl.reverse()
// })