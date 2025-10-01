// for conservative page:
$(document).ready(function () {
  $(".link").hide();
  $(".conservativediv").hide();
  $(".sidebar1").hide();
  $(".eagle").hide();
  $(".showwhy").hide();
  $(".off").hide();
$(".topic").hide();
  
  
  $("h2").click(function () {
    $(".link").slideToggle("slow");

    $(".sidebar1").delay(2000).fadeIn("fast");
    $(".eagle").delay(2000).fadeIn("slow")
    $(".topic").delay(2000).fadeIn("slow")
    $(".hathider").delay(500).fadeOut("slow");
  });
  
  
  $("video").click(function() {
    $(".off").toggle();
    
  });
  
  $(".off").click(function() {
       $(".showwhy").fadeIn("slow");
    $("video").hide();
    $(".off").hide();
                  
                  });
});
