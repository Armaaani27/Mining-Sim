// 
/* This app functions as a short mining simulator in which the user can collect various gems
and minerals by mining rocks. This app allows the user to create a wishlist of minerals 
that they would like to find during their next mining session and then outputs the list 
to the user. The user can then go mining to collect six minerals in total, all stored in a
list. The user is then shown the minerals that they failed to collect from both their 
wishlist and the list of all possible collectable minerals.
*/

/* Variables */

var mineralList = ["coal", "iron", "gold", "silver", "ruby", "sapphire", "emerald", "diamond"];
var miningWishlist = [];
var collectedMinerals = [];
var uncollectedMinerals = [];
var rockMinerals = [];
var userRock;
var userMineRock;
var desiredMineral;
var hitCount = 0;
var minedRocks = 0;

/* onEvents */

// takes the input of the user's desired mineral from the dropdown menu and appends it to 
// the wishlist, which is then displayed in the wishList output. each mineral can only be
// added to the wishlist *once*. the user can only add a maximum of six minerals to their 
// wishlist.
onEvent("addToWishlistButton", "click", function( ) {
  var count = 0;
  desiredMineral = getText("mineralInput");
  for (var i = 0; i < miningWishlist.length; i++) {
    if (miningWishlist[i] == desiredMineral) {
      count += 1;
    }
  }
  if (count < 1 && miningWishlist.length < 6) {
    appendItem(miningWishlist, desiredMineral);
    setText("wishlistOutput", "Wishlist: " + miningWishlist.join(", "));
  }
});

// resetWishlistButton empties the wishlist so that the user can fix any mistakes in their
// wishlist without having to reset the app
onEvent("resetWishlistButton", "click", function( ) {
  miningWishlist = [];
  setText("wishlistOutput", "Wishlist: ");
});

// nextButton takes the user to the rockSelectingScreen
onEvent("nextButton", "click", function( ) {
  setScreen("rockSelectingScreen");
});

// there are two homeButtons that both take the user back to the home screen. retryButton
// takes the user back to the home screen and also resets the entire app.
onEvent("homeButton", "click", function( ) {
  setScreen("homeScreen");
});
onEvent("homeButton1", "click", function( ) {
  setScreen("homeScreen");
});
onEvent("retryButton", "click", function( ) {
  setScreen("homeScreen");
  setText("wishlistOutput", "Wishlist: ");
  setText("collectedMineralsResults", "");
  setText("collectedMineralsOutput", "You have collected: ");
  mineralList = ["coal", "iron", "gold", "silver", "ruby", "sapphire", "emerald", "diamond"];
  miningWishlist = [];
  collectedMinerals = [];
  uncollectedMinerals = [];
  rockMinerals = [];
  hitCount = 0;
  minedRocks = 0;
  showElement("rock1");
  showElement("rock2");
  showElement("rock3");
  showElement("rock4");
  hideElement("mineRock1");
  hideElement("mineRock2");
  hideElement("mineRock3");
  hideElement("mineRock4");
  hideElement("hitIcon0");
  hideElement("hitIcon1");
  hideElement("hitIcon2");
});

// The argument used for the mineralSelector function is dependent on the rock that the
// user selects.
onEvent("rock1", "click", function( ) {
  mineralSelector(1);
});
onEvent("rock2", "click", function( ) {
  mineralSelector(2);
});
onEvent("rock3", "click", function( ) {
  mineralSelector(3);
});
onEvent("rock4", "click", function( ) {
  mineralSelector(4);
});

// calls the mineRock function
onEvent("mineButton", "click", function( ) {
  mineRock(userRock, userMineRock);
  // if the user has mined two rocks, they will be sent to the results screen
  if (minedRocks == 2) {
    setScreen("resultsScreen");
    setText("collectedMineralsResults", "You have collected: " + collectedMinerals.join(", "));
    // updateUncollectedMinerals is called with the miningWishlist as an argument.
    // If the uncollectedMineralsList is empty, the user will be told that they have
    // successfully collected all of the minerals in their wishlist. Otherwise, the
    // minerals that they failed to collect will be displayed.
    // updateUncollectedMinerals will be called again, this time with the list of all
    // possible minerals as an argument.
    updateUncollectedMinerals(miningWishlist);
    updateUncollectedMinerals(mineralList);
  }
});
// backButton takes user back to the rock selecting screen
onEvent("backButton", "click", function( ) {
  setScreen("rockSelectingScreen");
});

/* Functions */

// function selects the minerals that will be contained in each rock
function mineralSelector(rock) {
  setScreen("rockMiningScreen");
  hideElement("backButton");
  showElement("mineButton");
  rockMinerals = mineralList;
  // the first rock will have a higher chance of containing gold and ruby
  if (rock == 1) {
    showElement("mineRock1");
    appendItem(rockMinerals, "gold");
    appendItem(rockMinerals, "ruby");
    userMineRock = "mineRock1";
    userRock = "rock1";
  // the second rock will have a higher chance of containing coal and silver
  } else if ((rock == 2)) {
    showElement("mineRock2");
    appendItem(rockMinerals, "coal");
    appendItem(rockMinerals, "silver");
    userMineRock = "mineRock2";
    userRock = "rock2";
  // the third rock will have a higher chance of containing iron and sapphire
  } else if ((rock == 3)) {
    showElement("mineRock3");
    appendItem(rockMinerals, "iron");
    appendItem(rockMinerals, "sapphire");
    userMineRock = "mineRock3";
    userRock = "rock3";
  // the fourth rock will have a higher chance of containing coal and emerald
  } else {
    showElement("mineRock4");
    appendItem(rockMinerals, "coal");
    appendItem(rockMinerals, "emerald");
    userMineRock = "mineRock4";
    userRock = "rock4";
  }
  return rockMinerals;
}

// selects a random mineral for the user to collect every time the user clicks the mine
// button. the user can only mine 3 minerals per rock.
function mineRock(userRock, userMineRock) {
  var randomMineralNumber = randomNumber(0, rockMinerals.length - 1);
  if (hitCount < 3) {
    appendItem(collectedMinerals, rockMinerals[randomMineralNumber]);
    setText("collectedMineralsOutput", "You have collected: " + collectedMinerals.join(", "));
    if (rockMinerals[randomMineralNumber] == "diamond") {
      playSound("sound://category_achievements/vibrant_game_game_gold_tresure_chest_open.mp3", false);
    } else {
      playSound("sound://category_hits/retro_game_simple_impact_1.mp3", false);
    }
    showElement("hitIcon" + hitCount);
    hitCount += 1;
  // after the rock has been hit three times, the hitCount will reset and the mineButton
  // be replaced by the backButton
  } else {
    hitCount = 0;
    minedRocks += 1;
    playSound("sound://category_explosion/8bit_explosion.mp3", false);
    hideElement("mineButton");
    showElement("backButton");
    hideElement(userRock);
    hideElement(userMineRock);
    hideElement("hitIcon0");
    hideElement("hitIcon1");
    hideElement("hitIcon2");
  }
}

// updates and returns the list of uncollectedMinerals to be displayed in the results 
// screen. while loop is for debugging purposes
function updateUncollectedMinerals(listName) {
  while (listName.length > 8) {
    removeItem(listName, listName.length-1);
  }
  uncollectedMinerals = listName;
  for (var i = 0; i < collectedMinerals.length; i++) {
    for (var j = 0; j < listName.length; j++) {
      if (collectedMinerals[i] == listName[j]) {
        removeItem(uncollectedMinerals, j);
      }
    }
  }
  if (listName == miningWishlist) {
    if (uncollectedMinerals == "") {
      setText("uncollectedMineralsResults", "You have collected all of the minerals on your wishlist!");
    } else {
      setText("uncollectedMineralsResults", "From your wishlist, you have failed to collect: " 
        + uncollectedMinerals.join(", "));
    }
  } else if (listName == mineralList) {
    setText("uncollectedMineralsResults1", "Out of all obtainable minerals, you have failed to collect: " 
      + uncollectedMinerals.join(", "));
  }
}

// Images of rocks from pixabay.com. Pickaxe icon from clipart-library.com. "hit" icon from flaticon.com.
// All other icons and sound effects from the code.org library.
