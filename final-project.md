# Ilianna's Final Project {#final-project-top}

## [Project Link](topics/final-project/index.html)

## Mini Games

[Code](https://github.com/iliannaf/cart253/blob/main/topics/final-project/js/script.js)

<img src="topics\version-control\version-control-workflow\images\menuPage.png" alt="Menu Page" width="600">

## [Journal 1 - November 19, 2026](#final-journal-1)

## [Journal 2 - November 26, 2026](#final-journal-2)

## [Journal 3 - December 3, 2026](#final-journal-3)

## [Journal 4 - December 10, 2026](#final-journal-4)

---

## Journal Entries

### Journal 1 - November 19, 2026 {#final-journal-1}

This week was the first week of working on the final project for CART 253. For my final project, I decided that I wanted to create a website that features several mini games. My idea is to have a main home page with buttons for each of the mini games. Clicking on a button will take the user to the corresponding game. As of right now, I would like to create five mini games, but if time becomes an issue, my goal is to have at least three completed games by the end of the project.

I want the mini games to be relatively simple and short, with straightforward instructions that make them easy for anyone to understand and play. I have not decided what each mini game will be yet, but I would like them to be different enough from one another so that there is at least one game for everyone to enjoy. I am thinking about using some of my previous prototypes from this class and developing them further, but I would also like to challenge myself by creating some completely new games. I think it would be interesting to have at least one of the mini games be multiplayer in some way, although I have not decided how I would implement this yet.

This week, I focused on creating the main home page with all of the buttons that will eventually lead to the mini games. Everything is currently functional, but the graphics are just placeholders for now and will be updated once I have finished developing the games. I think it might be cool to have each button display a picture representing its mini game, with the title underneath. This would make the home page more visually interesting and give users an idea of what each game is about before clicking on it.

I also decided to reuse one of my previous prototypes from week 7, when we learned about arrays. I really enjoyed making my "Starry Sky" prototype and wanted to develop it further. Originally, the game involved clicking on stars to connect them and create custom constellations. This week, I expanded on the original idea so that players can now create several different constellations that are not connected to one another. I think this adds more possibilities to the game and makes it more interesting for users.

For the remaining mini games, I am considering taking inspiration from some of my other previous prototypes. However, I was also thinking about creating digital versions of classic games, such as TicTacToe or Connect Four. I think these would be fun additions because they are familiar games that most people already know how to play.

So far, I have used several concepts that we learned throughout the semester, including variables, functions, arrays, loops, events, and conditionals. I am glad that I have been able to incorporate almost all of these concepts into my project. However, I would still like to experiment with using them in different ways to continue improving my coding skills.

<img src="topics\version-control\version-control-workflow\images\starrySky2.png" alt="Starry Sky V2" width="600">

---

### Journal 2 - November 26, 2026 {#final-journal-2}

This week was the second week of working on the final project for CART 253. I continued my work on the mini games and managed to make game 2 and game 3.

For game 2, I used some code from one of my prototypes from week 4, when we learned about conditionals. I wanted one of the mini games to be multiplayer, so I updated the code from my "hockey game" prototype, which was originally inspired by the weekly challenge from that week. Originally, there was only one player, which didn't really make sense for a hockey game, so I added a second player. Since the original prototype used the mouse to move the player token, I had to change the way that the player tokens move, since there's only one mouse. My solution was to make one player use the WASD keys and the other player use the IJKL keys on the keyboard, that way both users can play at the same time. For some reason, using the "key pressed" function to move the player tokens like I normally would was not working out, so I had to find a different method. After some online searches, I found a way that worked which involved adding event listeners, which was confusing but it works, so I am happy. Another thing that I changed from my original prototype, was the way that the puck moves when the player token hits it. I did not really like the original movement because it did not feel very smooth and it would not continue moving after it was touched, it would just move a little and then stop. It also would not move straight, just side to side, little by little. In my new version of this hockey game, I made it so that the puck moves smoothly, continues moving, slows down and then comes to a stop, making a better game experience. I also changed this version of the hockey game by constraining the player tokens and the puck to the canvas.

For game 3, I wanted to create a simple game that would be familiar to everyone, so I decided to make a game of TicTacToe. I used arrays and for loops to create the board for the game. When I originally had the idea to make this game, I thought that it would be fairly simple to make, but it turned out to be more complex then I thought. It took me awhile to figure out making the board and getting the Xs and Os to be in their respective cells and then make sure the game knew how to determine who won.

The next steps for my final project are to make the last two mini games and make the menu page nicer. I am still open to making less than five mini games if it gets to be too much, but as of right now I think that I can get it done. For the menu page, I was originally thinking of having a unique title, but now I think I might just make the title "Mini Games". Not very original, but I don't think it really needs to be.

<img src="topics/version-control/version-control-workflow/images/AirHockey.png" alt="Air Hockey" width="600">
<img src="topics/version-control/version-control-workflow/images/tictactoe.png" alt="TicTacToe" width="600">

---

### Journal 3 - December 3, 2026 {#final-journal-3}

This week was the third week of working on the final project for CART253. Unfortunately, this was an extremely busy week for me, so I was not able to work on my project as much as I would have liked to. Instead of creating the fourth and fifth mini games, I dedicated the little time that I had to updating my second and third mini games. After reading the feedback that I received on Moodle for one of my journal entries, I agreed with the fact that these mini games were very generic and derivative.

For my "Air Hockey" mini game, it looked just like a typical game of air hockey. Originally, that was exactly what I was going for, but looking at it now, it does seem kind of boring. I started thinking of different things that I could do to make it more original, so I settled on changing the designs of the player tokens, the puck and the goals. I wanted the game to have a theme, so came up with several versions. One of my ideas was to make the player tokens into hands, that were trying to hit the puck which would be a cookie, into the goals which would be mouths. I wanted to do this by using images, but I had a lot of trouble getting the images to load into my game, so instead I decided that I would come up with an idea that I could execute by drawing the objects in the code. In the end, I chose to do a bee themed hockey game, where two bees are fighting over a flower and trying to get it into their beehive.

For my "TicTacToe" mini game, I felt the same way that I did about the "Air Hockey" mini game. It was definitely boring and looked like any other game like this. To make it more original, I thought about trying to add a new element/rule to the game, but since I already had some trouble with the original code, I decided to just change the graphics instead. Rather than using the usual Xs and Os for the game, I changed it to suns and moons.

Even though I was not able to start working on my fourth and fifth mini games this week, I did start brainstorming possible ideas for what these games could be. For one of them, I would really like to try and make a platformer, where the player needs to collect enough items to win. Maybe they can't touch the floor or they need to restart? Still thinking of what I want to do.

For next week, I still need to make the other two mini games for my project. I would also still like to come up with some new design ideas for the menu page. Originally, I wanted to use pictures of the actual mini games to make the buttons, but after all the problems I had trying to get pictures to work in my project, I think I need to think of a new idea.

<img src="topics\version-control\version-control-workflow\images\BeeHockey.png" alt="Bee Hockey" width="600">
<img src="topics\version-control\version-control-workflow\images\AstralTictactoe.png" alt="Astral TicTacToe" width="600">

---

### Journal 4 - December 10, 2026 {#final-journal-4}

This week was the fourth and final week of working on the final project for CART253. I was able to create the fourth and fifth mini games, design the home page and fill in the README file for this project. 

For the fourth mini game of my project, I was able to make the platformer that I originally wanted to make. I knew that I wanted the game to involve a character jumping from platform to platform in order to collect items, so I brainstormed some possible themes. In the end, I decided to make a monkey that needed to jump across platforms to collect bananas. The player controls the monkey using the left and right arrow keys and the space bar to jump. They need to collect ten bananas in order to win. While making this game, I was surprised because I thought that it was going to be a lot more difficult than it actually was.

For the fifth mini game of my project, I did not have any ideas that I had come up with during the previous weeks. While thinking of what I wanted to make, I decided that I should make something different from the mini games that I had already made. In the end, I settled on making a maze. Just like game four, I wanted to give game five a theme. I decided to make the player control a bear, that needed to make its way through a maze to get to a pot of honey. Making the maze made me feel similar to how I felt making the TicTacToe game, because I used arrays to make both grid systems. Making both games made me realize just how versatile arrays can be and how much I still do not know about them.

For the menu page of the project, I wanted each button to be reminiscent of their respective mini games. For the first button, I made it dark blue and put some stars on it. For the second button, I made it green and drew a bee on it, the same way that the players' characters are in the game. For the third button, I made it purple and added the sun and moon drawings from the game. For the fourth button, I made it purple and added a banana drawing from the game. For the fifth button, I made it yellow and added the same honey pot drawing from the game. In the end, I am happy with how playful the buttons look.

Overall, I am very happy with how my final project turned out. I am glad that I was able to make all five of the games that I wanted to make in time. The fact that this is the end of this project is a little bittersweet, because on one hand I am very glad that I no longer have to worry about making this project work, but on the other hand it was fun getting to create these mini games. In the future, I am excited to continue using P5.js to make other projects.

<img src="topics\version-control\version-control-workflow\images\thisplatformerisbananas.png" alt="Game 4" width="600">
<img src="topics\version-control\version-control-workflow\images\grizzlymaze.png" alt="Game 5" width="600">
<img src="topics\version-control\version-control-workflow\images\menuPage.png" alt="Menu Page" width="600">

---

### [Back to Top](#final-project-top)
