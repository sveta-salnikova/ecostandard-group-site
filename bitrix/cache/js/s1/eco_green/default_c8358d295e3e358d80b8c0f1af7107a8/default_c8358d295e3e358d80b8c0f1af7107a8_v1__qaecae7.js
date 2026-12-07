var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");

; /* Start:"a:4:{s:4:"full";s:91:"/local/templates/eco_green/components/bitrix/news.list/city-choice/script.js?17186319733223";s:6:"source";s:76:"/local/templates/eco_green/components/bitrix/news.list/city-choice/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
const cityChoice = {
  btnDesktop: null,
  btnMobile: null,
  btnClose: null,
  wrapper: null,
  links: null,
};

cityChoice.init = () => {
  cityChoice.btnDesktop = document.querySelector('.position, .top-position');
  cityChoice.btnMobile = document.querySelector('.main-menu__city');
  cityChoice.btnClose = document.querySelector('.city-choice-wrapper .city-choice__close-block');
  cityChoice.wrapper = document.querySelector('.city-choice-wrapper');
  cityChoice.links = document.querySelectorAll('.city-choice__city-list li span');

  if (cityChoice.btnDesktop) {
      cityChoice.btnDesktop.addEventListener('click', cityChoice.open);
  }

  if (cityChoice.btnMobile) {
      cityChoice.btnMobile.addEventListener('click', cityChoice.open);
  }

  if (cityChoice.btnClose) {
      cityChoice.btnClose.addEventListener('click', cityChoice.close);
  }

  if (cityChoice.links) {
      cityChoice.links.forEach((link) => {
          link.addEventListener('click', (e) => {
              const url = link.getAttribute('url');
              cityChoice.change(link.innerText, url);
          });
      });
  }
};

cityChoice.open = () => {
  console.log('cityChoice.open called');
  fadeIn(cityChoice.wrapper, 300);
  document.body.classList.add('off-scroll');
};

cityChoice.close = () => {
  console.log('cityChoice.close called');
  fadeOut(cityChoice.wrapper, 300);
  document.body.classList.remove('off-scroll');
};

cityChoice.change = async (cityName, url, cb) => {
  console.log('cityChoice.change called with cityName:', cityName, 'url:', url, 'cb:', cb);
  const data = {
      cityName: cityName,
      type: 'confirm',
  };

  await fetch('/ajax/city.php', {
      headers: {
          'Content-Type': 'application/json',
      },
      method: 'POST',
      body: JSON.stringify(data),
  })
  .then(response => response.json())
  .then(result => {
      if (cb) {
          cb();
          return;
      }

      if (url) {
          window.location.href = url;
      } else {
          window.location.reload();
      }
  })
  .catch((error) => {
      console.error('cityChoice.change, error:', error);
  });
};

document.addEventListener("DOMContentLoaded", (e) => {
  cityChoice.init();
});

BX.addCustomEvent("onFrameDataReceived", function () {
  cityChoice.init();
});

jQuery(document).ready(function() {
  let tek_city;
  
  if ($('.city-choice__city-list li').is(".active")) {
      tek_city = $('.city-choice__city-list li.active');
      $(".city-choice__city-pointer").css({"top": tek_city.attr("top") + "px", "left": tek_city.attr("left") + "px"});
  } else {
      $(".city-choice__city-pointer").hide();
  }

  $('.city-choice__city-list li').hover(
      function() {
          $(".city-choice__city-pointer").css({"top": $(this).attr("top") + "px", "left": $(this).attr("left") + "px"}).show();
      },
      function() {
          if (tek_city) {
              $(".city-choice__city-pointer").css({"top": tek_city.attr("top") + "px", "left": tek_city.attr("left") + "px"});
          } else {
              $(".city-choice__city-pointer").hide();
          }
      }
  );
});

/* End */
;; /* /local/templates/eco_green/components/bitrix/news.list/city-choice/script.js?17186319733223*/

}

/*
     FILE ARCHIVED ON 03:34:45 Sep 29, 2026 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 12:45:47 Dec 07, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.42
  exclusion.robots: 0.066
  exclusion.robots.policy: 0.059
  esindex: 0.006
  cdx.remote: 49.316
  LoadShardBlock: 1228.075 (3)
  PetaboxLoader3.datanode: 379.62 (4)
  PetaboxLoader3.resolve: 133.873 (2)
  load_resource: 370.654
*/