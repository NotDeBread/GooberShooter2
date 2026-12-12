{cl}
# prerelease0
Initial release

{cl}
# prerelease1
## ADDITIONS
- Points, style, and combo
- Game over screen
- New weapon contact damage player attribute
- You can now hold Shift+R to quickly restart the game
- Textures to untextured challenges
- Textures to untextured cosmetics
- Textures to some untextured items
- Selected enemy preview in sandbox
- Skywalkr character texture
- Throwable coin texture
- Notifications
- Settings
- More upgrades
  - Red Mushroom
  - Blue Mushroom
  - Broken Hourglass
  - Soap
- More power items
    - Perfume (maybe works? i dont remember if i finished it or not)

## CHANGES
- Revamped the game settings menu
- Enemy damage now scales with level
- The player now has damageMult and melee.damageMult attribute for better damage scaling
- Damage popups for crit bullets now have an exclamation mark
- Changed some player attribute changes in the tutorial
- Modified some item descriptions
- Made the throwable coin power item look nicer
- Changed some menu buttons have different hover and select styles
- Displayed damage text on enemies now use backdropFilter: invert(); for better readability on other enemy colors
- Changed title screen 'DEMO' text to 'PRESENTATION DEMO' instead
- Hid the in-game player cosmetic as it is not finished yet

## BUG FIXES
- Fixed the bullet spin attribute with magnetic ammo
- Fixed the red box shadow that appears when at low HP not going away
- Game no longer softlocks when dying
- Fixed a crash when having negative power while grazing
- Fixed player shooting when having charge round while hovering on the sandbox
- Fixed player explosiveHeal attribute
- Gave the Dash power item charge cost
- Fixed some layering issues in-game
- Fixed some issues with the prompt menu
- Fixed inconsistent back buttons in menus

## OTHER STUFF
- Added comments for each player attribute in the game.js file
- Removed out of date, commented out code
- Started early work on background music support with music by BBDawgs
- Started early work on elixirs
- Optimized some player cosmetic code
- Removed unnecessary .vscode folder

Keep in mind the game is very much not done!!!

{cl}
# playtest0
## ADDITIONS
- Elixirs
- New items
  - Golden Mushroom
  - Chicken Alfredo
  - Error
- New Power Items
  - Supermagnet
  - Molotov
  - The D6
  - Wisp
- New enemies
  - Leech: A small, immobile enemy that deals constant damage to the player while alive
  - Idol: A small, immobile enemy that prevents the player from healing while alive
  - Debread Cube (Sandbox only): Run
- New style bonuses
  - Ricoshot: Reflect a player projectile into an enemy
  - Fragmented: Deflect an enemy projectile with the Supermagnet power item
- Added the rest of the missing textures
- Player and enemies can now catch on fire when colliding with the new fire objects
- Enemies now have a new 'regen' attribute that adds or subtracts health every tick
- Completed work on the tutorial
- Added elixirs menu in the sandbox
- Added a tab underneath the shop that shows the players power item and elixirs
- sog
- Started work on music
- Added new settings

## CHANGES
- Completely reworked how the shops picks and displays items. Now players can buy power items and elixirs
- Cocoon enemy now looses health over time
- Enemies no longer drop coins, instead waves spawn coins in the center of the area
- Quick wave clear money bonuses have been removed
- Completely reworked pickups
- Play button in the main menu now has increased height
- Player customization menu now has a 'UNDER CONSTRUCTION' indicator
- Shop items now have more visible rarity colors
- Removed the magnet item

## BUG FIXES
- Enemy poison fields now mimic the color of the enemy
- Player can now be effected by explosion knockback
- Tennis ball power item now deals contact damage
- Waves can no longer progress while the player is dead
- Shop background no longer has a white outline when fullscreened
- Removed useless customize button in the character select menu
- Temporarily removed the Run Stats button in the pause menu
- Temporarily removed the banish button from the shop

## OTHER STUFF
- Explosions can now be any specified color
- Heath bar number now uses the formatNumber function
- All enemies and pickups are now stored in a elems object to improve performance
- Player dirVels no longer get cleared when hitting a wall
- Player can now have a negative dirVel
- Moved player waveInterval attribute into the misc section
- Upgrades can now have animated textures
- Tooltips can not have multiple tags

{cl}
# playtest1
## BUG FIXES
-Fixed an issue where the waves wouldn't start in the survival gamemode
-Fixed an issue that softlocked the player in the tutorial because they don't have enough money to buy items
-Fixed a crash when using the Weapon+ or Melee+ challenges


{cl}
# playtest2
## ADDITIONS
- New Power Item: Extra Mag
- New player stillSpeedIncrease attribute that increase reload speed when standing still
- Added missing hit sound

## CHANGES
- Enemy health scales less per level

## BUG FIXES
- Player immunity time works now

{cl}
# playtest3
## CHANGES
- Rewrote how the player weapon is positioned
- Implemented Plonks textures for weapons
- First wave of a run no longer starts instantly
- Added a prompt on startup that notifies non-firefox users about browser specific issues
- New weapon easing setting
- Removed plonks heroin consumable information on the player card as it is not made yet

## BUG FIXES
- Fixed an issue where players could buy elixirs past their max tier

{cl}
# playtest4
## ADDITIONS
- New challenge 👀
- You can now hold shift and click when booting the game to instantly be put into the sandbox
- New character: Lorna
- Implemented new weapon textures by plonk
- Added enemy easing setting
- New player attribute; bullet.slow, which slows down enemies when hit by a player bullet
- New sandbox enemy: Moving Dummy

## CHANGES
- Menu prompts now have a blurred background

## BUG FIXES
- Fixed OP Hourglass texture not appearing correctly
- Fixed game over screen not showing items bought and money spent
- Fixed an issue where high level enemy health bars wouldn't be filled all the way when spawned

{cl}
# playtest5
## CHANGES
- Disabled the April Fools challenge
- Players don't lose as much POWER when getting hit
- FPS counter now appears in menus

## BUG FIXES
- Upgrade textures in the shop can no longer be dragged

{cl}
# playtest6
## ADDITIONS
- Some characters now have large portrait textures in the character select menu (with help from Plonk)
- New character: Tammy
- New power item: Demon Core
- New challenge: Hidden
  - Enemies spawn invisible
- The player now has a 'player.maxWeaponDistance' attribute that changes the limit of how far the weapon can be away from the character
- Enemies can now have a 'creep' attribute that allows them to spawn a trail of poison fields
- Enemy sandbox menu now has useful info on how to place enemies
- New setting: Show area overflow
  - Displays area objects located outside of the game bounds

## CHANGES
- Runs now start with $25 instead of $10
- Sprinter enemy has been nerfed
  - Speed: 8 -> 7
  - Melee Damage: 10 -> 7
- Slime enemy has been buffed
  - Now creates a trial of poison fields
- Added some missing enemy descriptions
- Enemy sandbox menu has been redesigned
- The game settings back button now becomes hidden if you're on the first page
- Peep now starts with the new 'Demon Core' power item

## BUG FIXES
- Fixed an issue where 'mounted' enemies would move
- Fixed an issue where the money counter wouldn't display any money when the run starts
- Fixed an issue where poison fields wouldn't be removed when starting a new run
- Style bonuses points are now rounded
- Optimized style bonus to not lag the game over time
- Fixed the Nuclear Waste upgrade literally lying to you
- Fixed a bunch of typos

{cl}
# playtest7
## ADDITIONS
- New characters
  - Bean
  - Phoenix
  - Quantum
  - Glorp
  - Tico
- New elixir
  - Batter elixir: +10 Max POWER (Maxes out at tier X)
- New challenges
  - Wheelchair
  - SkillsUSA Judge Mode
- New player attribute 'fireTouch' that sets enemies on fire that are colliding with the player
- New weapon attribute 'physRecoil' that applies velocity to the players weapon when shot
- New style bonus 'shocked' for when dealing damage to an enemy using an electricity chain
- Pre-title screen now shows Plinkel credited for extra art

## CHANGES
- Buffed Explosive Vest upgrade (deals 25% of your damage -> 100% of your damage)
- Nerfed Fighter Elixir (+1.25 Melee damage mult -> +0.75 Melee damage mult)
- Nerfed Gunslinger Elixir (+1.25 Damage mult -> +0.75 Damage mult)
- Buffed Space Elixir (Buy limit 10 -> Buy limit 15)
- Clicking while at 0 ammo now automatically reloads the weapon
- Nerfed Bomber enemy (10 speed -> 5 speed)
- Nerfed Sprinter enemy (7 speed -> 6 speed, 7 damage -> 5 damage)
- Nerfed slime enemy (50 health -> 35 health)
- Enemy poison fields now have a infill color
- Player now starts with +5 parry heal
- Player now starts with 25 melee damage instead of 20
- Lowered the knockback from the explosive vest explosion from 100 to 50
- Altered the player death blood particles
- Players max POWER can now be changed
- Disabled explosion screen shake
- Removed 'PRESENTATION DEMO' from the title screen
- 4 character appear on the title screen instead of 5
- Removed the tutorial from being a gamemode option. It is now its own button in the gamemode select screen
- Removed begging text from the title screen
- Made it more obvious that the sprint gamemode cannot be selected
- Small player sprite now appears alongside the large player portrait in the character select menu
- Wave text in-game now shows /∞ instead of /100
- Characters can now be select while having presentation mode on
- showGameOverflow setting is now enabled by default
- Fixed some typos

## BUG FIXES
- Fixed an issue where starting a run with a modified area size stat wouldn't update until the UI updates
- Fixed some inconsistencies with the tutorial dialogue
- An image now replaces the background shader if it fails to load
- Fixed an issue where hovering on an empty power item slot after starting a new run would throw an error

## OTHER STUFF
- Started early work on bosses
- Added tick-based timeouts
- Rewrote how the pre-title screen is displayed

# playtest8
## ADDITIONS
- New characters:
  - Quantum
  - Erix
  - Slip
  - Tana
- New challenges:
  - Spontaneous: Waves spawn instantly with no delay
  - Greed: Bullets have a 25% chance to spawn a copper coin, waves no longer drop coins
- New upgrades:
  - Golden Ammo: Bullets gain a +1% chance to spawn a copper coin
- New Power Items
  - Tesla Coil: Spawns a Tesla Coil on your crosshair, dealing constant electricity damage to random enemies.
  - Walfling (Walf character exclusive): Spawns a Walfling on the crosshair. Walflings fire projectiles that mimic player bullet attributes. Explodes after 300 ticks.
- New 'powerRegen' player attribute that gives the player POWER over time
- New 'speedDiv' bullet attribute that divides a player bullets speed every tick
- New 'coinChance' bullet attribute that gives player bullets a chance to spawn a coin
- New 'knockback' melee attribute that pushes enemies when meleed. This value starts a 5 in a run
- New 'burst' ammo attribute that lets the player fire multiple bullets in a sequence automatically

## CHANGES
- Phoenix and Walf now have exclusive weapons
- Quantum and Phoenix now has unique character attributes
- Changed Wasp's large character portrait to have more accurate colors
- Knuckleblaster item now gives melee knockback
- Enemies can now have a 'beamWidth' attribute that create a line between the player and enemy, which is used by the Leech and Idol
- Electricity chains now have a new look
- Bullet ammo character repeat is now limited at 50 instead of 100
- Fixed Wheelchair challenge not giving any max ammo

## BUG FIXES
- Fixed tab title not updated between gamemodes and screens
- Style bonuses points are now rounded

## OTHER STUFF
- Added a new pickup 'battery' which gives the player POWER when picked up. This cannot appear in game yet

{cl}
# playtest9
## ADDITIONS
- New characters:
  - The Horse: run
  - Olive (in the script, but has no texture)
- New upgrades:
  - Radioactive Ammo: Bullets gain a damaging aura, dealing up to +150% of your damage every 10 ticks
- New Power Items:
  - Pringles Can: Throws a pringles can towards your cursor, dealing 1000% of your damage on impact and pushes enemies away.
- New enemies:
  - Replicator: Slow-moving enemy that fires splitting projectiles.
  - Sorcerer: Slow-moving enemy that fires seeking projectiles.
- Added bossbars, currently, only the DeBread cube has it, but bosses will soon
- New bullet attributes:
  - RadiationSize: Defines an area around the projectile that deals damage to enemies
  - Style: Changes the look of the projectile, 0 = player bullet, 1 = enemy projectile
- New skins for Bean:
  - Stew
  - Noodle
  - Soup
- Added a large portrait texture for slip (@slip_racc)
- Certain bullet attributes add texture overlays, such as magnetic and electric ammo
- Splitting ammo and seeking ammo now creates unique particles
- Radiated and explosive projectiles now display a circle around it showing its area size
- Explosions now have sfx

## CHANGES
- Completely reworked how projectiles work. The player and enemies share the same projectile logic, meaning that enemies can now have player bullet attributes
- Slightly altered the poison field spawning animation
-Redid Fella large portrait texture

## BUG FIXES
- Fixed an issue where some enemies wouldn't be damage when multiple are meleed
- Fixed an issue where if the player quits the game while in the tutorial, the shop wouldn't have any pointer events (@UnlivingSkunk)
- Fixed odd popup text positioning
- Removed the placeholder 'desc' from player skins
- Fixed Phoenix character having a broken speed stat
- Fixed broken challenge text for the SkillsUSA Judge Mode challenge

## OTHER STUFF
- Rewrote enemy logic
- Explosions can now have a set opacity

{cl}
# playtest10

## ADDITIONS
- New power item:
  - Impulse Grenade: Creates a shockwave that pushes back enemies
- New projectile attribute:
  - fireyAmmo: Sets targets on fire when hit
- Fire paws weapon now have a unique bullet texture

## CHANGES
- Modified upgrades:
  - Ghost Ammo now reduces less damage but now reduces damage multiplier and knockback
- Performing a melee now creates a popup text showing the damage delt
- Poison fields now create popup texts for damaging the player
- Character cosmetic customization is now hidden

## BUG FIXES
- Enemies no longer move after game over
- Fixed broken popup text animation
- Fixed player contact damage crashing the game
- Bullet texture overlays now cant be dragged
- Fixed Supermagnet power item crashing the game
- Fixed poison fields not damaging enemies
- Fixed static socks crashing the game
- Ported tutorial enemies to the new enemy system
- Fixed Tennis Ball power item not working
- Fixed Coin power item not working

{cl}
# playtest11
*More bugfixes!*

## ADDITIONS
- New challenge
  - Classic: Everything in the shop becomes free, but the player can only purchase one at a time
- New player attribute:
  - armor: Reduces the amount of damage taken by the player.
- New particle system, which is currently only used by projectile effects
- New characters menu in the sandbox to change character in game
- Maringue character now has a large portrait texture
- Wisps now have textures
- New setting 'Skunk Mode' that changes the melee keybind to F (@UnlivingSkunk)

## CHANGES
- Buffed Skywalkr's weapon: (3000ms reload speed -> 2000ms) (@trueskywalk3r)
- Popups now have a slight rotation animation
- DeBread Cube now has homing and splitting projectiles
- Trying to fire a weapon with 0 max ammo no longer plays sfx
- Raised old system particle cap to 100 (from 50)

## BUG FIXES
- Ported Nerf Sentry sandbox enemy to the new enemy system
- Fixed enemy poison fields not playing sfx
- Fixed broken particle translation animation
- Fixed player 'fireTouch' attribute not working
- Fixed Wisp projectiles not having an origin
- Fixed Walfling projectiles not having an origin
- Radiated ammo no longer creates damage popups for non-active enemies
- Fixed player 'weaponContactDamage' attribute crashing the game.
- Fixed tennis ball collision damage crashing the game
- Fixed Third Eye item not working
- Fixed Coin power item not colling with projectiles

## OTHER STUFF
- Started early work on keybinds
- Particle count now appears in the debug overlay (only particles from the new system)

{cl}
# playtest12
## ADDITIONS
- Achievements
  - Completing achievements now unlocks certain items
- Collection menu
- New 'hardDamage' player attribute, which temporarily reduces the players max HP
  - Currently, only the Leech enemy applies hard damage
  - You can apply hard damage in the sandbox
- New 'healthRegen' player attribute, which modifies the player's health every tick by the value
- New run stats menu in the pause menu that currently only shows what items the player has bought throughout the run
- New item:
  - The Tophat: 'All damage taken becomes reduced by +50%'
- New menu system
  - Progressing though menus now uses buttons that appear on the top of the screen
  - This also puts the character select menu behind the PLAY button, so the player is prompted to choose a character before moving into game settings
- Skywalkr now has a large character portrait (@trueskywalk3r 👀)
- When entering the shop, the player can now get money bonuses, by performing certain things, like a perfect wave clear
  - This is a in progress feature, currently there are no possible money bonuses to gain
- Supporters now appear in the credits popup
- New 'Sound' and 'Fun' settings menus
  - These menus have no functionality yet
- 'Account' settings menu now has a 'Delete Save' button

## CHANGES
- When below 10% HP, the health bar gets a pulsing red animation
- When at max POWER, the POWER bar gets a pulsing orange animation
- Report a bug button is now under the main menu title
- Submenu titles now get the textFlow animation
- The Horse character now has a new tag
-

## BUG FIXES
- Parry poison fields (the ones created by the Pepto Bismol item) actually work now
- The game no longer runs while in the menus
- Completing the tutorial now resets the current gamemode back to survival
- Skywalkr character now has a game tag

## OTHER STUFF
- Tick based timeouts can now easily be created using the 'createTimeout' function, which functions the same way the vanilla 'setTimeout' function works
- Added support for dropdown settings in the settings menu

# playtest13
## ADDITIONS
- New characters:
  - Nyan
  - Wolff
- New upgrade:
  - Shrapnel: Hitting an enemy with a parried projectile creates +3 projectiles that mimic player bullet attributes with 50% less damage
- New enemies:
  - Pyromaniac: A large, slow-moving enemy that fires large, explosive, splitting projectiles.
  - Turret: A small, stationary enemy that rapidly fires low damage projectiles.
  - Nuclides: A stationary enemy that fires radioactive bouncy ammo.
- Enemy SFX, with SFX from @dottr
  - This can be turned on in the 'Fun' menu in settings
- New player attribute 'parryShrapnel' that spawns player projectiles after hitting an enemy with a parried projectile
- New style
  - Projectile Boost: Parry a player projectile
- Main menu now has fun facts in the upper left corner
- A warning regarding save data inconsistencies is now displayed on the top right of the main menu

## CHANGES
- Removed Skywalkr as an option in the Enemy SFX setting
- Removed consumable SFX setting
- Increased the spawn time of enemies in survival
- Player melee size has been decreased from 50 to 25
- Meleeing a projectile now increases its speed by 10 instead of multiplying it by 3
- Projectiles with the coinChance attribute now creates particles
- Pressing H in the sandbox now toggles the sandbox menu
- Increased the first tutorial dummy's HP to 100 from 80
- Notifications are now positioned on the bottom left of the screen
- Paint the World Red achievement now has a texture
- Classic challenge now has a texture
- Bite weapon now has a unique bullet texture
- Removed the B Dawgs music credit in the opening sequence
- Main menu characters now move a little slower
- Locked or unknown items in the collection menu now have a darker texture
- Survival gamemode is now selected by default
- Getting an achievement now saves the game
- Buying an item that randomly effects stats now creates a notification showing which stats changed
- Some mythic items now have special text
- Molotov power item now uses the new particle system
- Tesla Coil power item is now effected by the player.passiveAbilityMult player attribute
- Nerfed Strength Elixir:
  - +0.5 Damage/Melee Damage mult -> +0.25 Damage/Melee Damage mult
- Nerfed Fighter Elixir:
  - +0.75 Melee Damage mult -> +0.5 Melee Damage mult
- Nerfed Gunslinger Elixir:
  - +0.75 Damage mult -> +0.5 Damage mult

## BUG FIXES
- Enemy level number next to health bars now work again
- Enemy level now effects enemy projectile damage
- Enemy projectiles are now effected by the enemy.speedMult player attribute
- Fixed player immunity not working
- Player combo is no longer effected by light damage
- Counter Parry style now works again
- Going into the tutorial with a challenge selected no longer applies the challenge
- The report a bug button in the main menu actually works now
- Fixed poverty challenge not working properly
- Tennis ball collision damage now works
- Items can no longer be added to the collection while in the sandbox

## OTHER STUFF
- Enemies can now have the 'explosionImmunity' attribute
- Added a boss into cutscene, which cannot be seen in game yet
- Upgrades can now have a specified requirement to appear in the shop
- Fixed a bug that caused herobrine to spawn

{cl}
# playtest14
## ADDITIONS
- New character: Chip (@chipsicle)
- New enemy:
  - Erraticist: A fast moving enemy that fires splitting projectiles
- New power items:
  - Pepsi
    - Uses 50 POWER
    - Grants 1 random stat up
  - Diet Pepsi
    - Uses 50 POWER
    - Grants 2 random stat ups
    - Gives a +2% chance for shop items to become *pepsified*
    - Every two uses, the power of the stat ups increase
    - (Pepsified items cannot be bought)
- New bullet.drillTicks projectile attribute
  - This gives a chance for projectiles to gain additional drill ticks
- After wave 100, enemies can now become radiated, which increases its level
- Enemies now play a sound effect when shooting a projectile
- General player stats are now displayed on the left side of the screen (@dwellerofcaves)
  - Some characters will show additional, player exclusive stats in this UI
  - More advanced player stats can be shown when turning on debug mode in settings
- New Auto Reload setting which automatically reloads the players weapon when left-clicking at 0 ammo
  - This was originally enabled by default
- Particles from the new particle system can now be disabled and limited in settings
- All menus now change the tab text

## CHANGES
- Buffed items:
  - Mini Mushroom
    - Now gives +20% Reload speed
  - Mega Mushroom
    - +30 Max HP -> +40 Max HP
- Nerfed items:
  - Precision Goggles
    - +5% Crit chance -> +2% Crit chance
  - Scope
    - +10% Crit chance -> +5% Crit chance
  - Screw
    - +1 Drill ticks -> +10% chance for an additional drill tick
  - Drill Ammo
    - +2 Drill ticks -> +1 Drill ticks
  - Multishot
    - Rare rarity -> Epic rarity
  - Bottle (power item)
    - Now longer slows enemies down
- Firing a projectile now applies a jiggle animation to the players weapon
- Poison fields now have particles and a destruction animation
- Firing a weapon now creates particles
- Changed Douglas character
  - Now starts with the character exclusive 'Diet Pepsi' item (@dwellerofcaves)
  - While this character is being used, power items cannot appear in the shop
- Enemy damage taken text (used on dummies) is now more visible
- Bleeding enemies no longer take damage over time, but instead take increased damage from player projectiles
- Bleeding enemies now create blood particles
- Raised player immunityTime from 1 to 5 ticks
- Ported enemy death particles to the new particle system
- Once a portal spawns, the player no longer gains pickup range
- Raised the portals z-index
- An knockback explosion is now created when a portal spawns to push pickups away from it
- Projectile size is now limited at 50
- Removed the consumables button from the sandbox
- Removed the reset player button from the sandbox
- Removed the Presentation mode setting
- Pringles Can power item now has a mythic quote

## BUG FIXES
- Fixed player immunityTime (maybe)
- Enemy speed mult now effects projectile shot cooldown and speed
- Fixed Douglas name being misspelled (@dwellerofcaves)
- Fixed odd popup text positioning for explosion damage
- Fixed a bunch of typos in the tutorial
- Clicking a challenge now saves the game
- Fixed Wolff Perfection achievement having the wrong description
- Fixed odd Golden Mushroom description
- Fixed JS bug power item not working
- Fixed Wisp power item description lying
- Fixed Battery Elixir having a broken tier

## OTHER STUFF
- Rewrote poison fields
  - The `createPoisonField` function now takes a 'targets' array which helps the poison fields determine who to give damage to
- All damage functions now return the damage amount, which is used for popup texts
- Removed spawnEnemyOld function
- Removed old createBullet function
- Removed old unused weapons
- Layer 1 particles are now placed above area elements
- The `createExplosion` now takes in a `silent` argument which stops the explosion sound effect from playing
- Added support for sliders in the settings menu

{cl}
# playtest15
*The boss update*
## ADDITIONS
- Added bosses, which spawn every 25 waves in place of the shop.
  - Currently the only bosses that can spawn are Test Boss, Sasha (@Redjive2), Jake (@icelingbolt), and Plonk (@plinkel)
- New enemy: Behemoth
  - A very large, slow moving enemy that deals massive melee damage.
- New upgrades:
  - Sharp Plug (Uncommon)
    - Fills up the POWER bar
    - Lose 1HP for each POWER point gained
  - Black Feather (Mythic) (Crow's unique mythic item) (@remagworc)
    - Every time a bullet hits an enemy, its damage gets multiplied by 1.1
- New styles:
  - Double Kill
  - Triple Kill
  - Multi Kill
- New projectile attribute, `shotParticleColor`, which changes the color of the particle that comes out of the players weapon
  - This is currently only used with Plonk's Piss Weapon (@plinkel)
- New projectile attribute, `hitDamageMult`, which multiplies that projectiles damage every time it hits an enemy.
- Tick speed can now be changed in the sandbox tools menu
- Added some achievement textures
- Added some more fun facts for the main menu

## CHANGES
- DeBread Cube sandbox enemy now has an animated texture
- Enemy health and damage now scales less per level
- Combo now works differently, I can't really explain how but they do
- Enemy death particles have been ported to the new particle system
  - These particles now spawn with the players main color instead of red
- A popup now appears when dying for the first time, thanking the player for playtesting
- Some damage popup texts are now formatted, for example, showing '1 Million' instead of '1000000'
- Projectile Boost style bonus now grants less points and combo
  - 500 -> 250 Points
  - 50 -> 25 Combo
- Styles bonuses can no longer be gained while there are no enemies alive
- Changes DeBread's large portrait texture
- The wave counter no longer displays the number of waves until the next shop
- Extended barrel now reduces player projectile 'speedDiv'
  - This means that characters with projectiles that slow down can go further after buying the Extended Barrel

## BUG FIXES
- Fixed Monstrosity enemy not spawning poison fields
- Fixed an issue where poison fields created by enemy projectiles wouldn't deal damage to the player but other enemies instead
- The player can no longer heal from projectile boost
- The player now gains 1 POWER instead of 5 from performing a projectile boost
- Fixed an issue where shrapnel projectiles crashed the game
- Fixed an issue where parry poison fields crashed the game
- Fixed an issue where gaining POWER from grazing was limited at 100

## OTHER STUFF
- Enemies can now have a 'weight' attribute that gives them resistance to knockback
- Enemies can now have textures
- Enemies can now have a 'tick' function that runs every tick while they are alive
- Rewrote how waves spawn, currently it is kind of buggy, but that will be resolved later
- Player cooldown stats are now in ticks instead of milliseconds
- Tick based timeouts can now be cleared
- Clicking an error regarding a texture failing to load now creates another notification showing its link
- The player can no longer select text in the 'game' menu
- Popup texts are now center aligned
- Made a new function that automatically gives the player every achievement

{cl}
# playetest16 - The Collection Update
## ADDITIONS
- New character:
  - Isaac
- New bosses:
  - Jake (@icelingbolt)
  - Plonk (@plinkel)
  - Tana
  - Ashton
  - Walf
  - Phoenix (@.fancyman.)
  - Chip (@chipsicle)
- Altered some bosses
  - The Tutorialist now has a trail of 'shadows', similar to what they have in the tutorial
  - The Tutorialist can now spawn 'servants' that chase the player and explode into projectiles
- Game combat and Game clean music themes by @thugshaker.com
  - With this, there are now a few *music packs* the player can choose from:
    - Goober Shooter 2 (Default)
    - TBOI Mausoleum
    - TBOI Chest
    - The World Looks Red (ULTRAKILL)
- New power item: Pocket Change
  - Uses 5 POWER
  - Spawns one random coin
  - Has a 5% chance to spawn a battery instead
- New item: Hamsa
  - Grants homing to parried projectiles
  - +1 Luck
- New achievement: Item Abuse
  - Reroll a mythic item using The D6
- New enemy voice lines by @plinkel
- Music and SFX volume can now be changes in settings
  - With this, all of the SFX have been normalized and are all .mp3 files
- New player attribute:
  - `parryHoming`: Applies homing to parried projectiles
- Wave 100 bosses now have a special intro cutscene
- New 'Hide popup texts' setting
- Socials for all of the character creators can now be found in the credits menu

## CHANGES
- Nerfed Pyromaniac Enemy: (750HP -> 500HP)
- Buffed Skywalkrs weapon: (2.5 Damage -> 5 Damage) (trueskywalk3r)
- Buffed Sasha Character: (5 Speed -> 6 Speed) (@Redjive2)
- Changed Walf Character: Power items can no longer appear in the shop
- Nerfed Cluster Ammo item: (Epic rarity -> Mythic rarity)
- Buffed The D6 power item: (100 POWER cost -> 75 POWER cost)
- Rewrote the collection menu
  - The collection is now a popup instead of a full menu
- All large portrait textures have a white outline
- The player now gets returned to max health when a wave 100 boss spawns
- The `coinChance` bullet attribute can now spawn more valuable coins (higher value coins have less chance of spawning)
- Fighting a boss that is the same as the selected character now give it a random prefix from ['Evil','Fucked up','Twisted']
- Explosions now have a blur effect when fading away
- Projectile size can no longer be less than 5px
- Enemy projectiles with the `fireyAmmo` attribute now applies the `fire` status effect to the player
- Pickups now can only be picked up after being active for more than 25 ticks
- Generic button elements now have a background color and blur effect
- In the challenge select menu, there is now text saying that achievements and collection additions are disabled when having a challenge selected
- Re-added the B Dawgs music credit in the opening cutscene
- The game now saves when modifying a setting slider or dropdown
- Items in the collection now show how many times each item has been bought
- Items that increase max ammo can no longer appear in the shop if the player has infinite ammo
- The JS Bug power item no longer effects bosses
- Rerolling the shop using the D6 now follows item requirements
- The Pepsi and Diet Pepsi power items no longer give `drillTicks` stat ups but instead give `drillChance` stat ups

## BUG FIXES
- Character perfection achievements now get collected after the wave 100 boss is defeated
- Fixed an issue where waves would spawn in the tutorial
- Fixed an issue where the idol enemy would not prevent the player from healing
- Fixed an issue where runs would start with 10 ammo regardless of the players max ammo
- Fixed an issue where all power items would appear in the shop regardless if it was unlocked or not

## OTHER STUFF
- `DeBread.playsound` no longer takes a `volume` arguement
- All bosses have been separated into `bosses` and `minibosses`
  - Bosses spawn in intervals of 100 waves
  - Minibosses spawn in intervals of 25 waves
- Tutorialist textures are now stored in a sub `tutorialist` folder
- New enemy attributes
  - `bossBarTexture (string)`: Replaces the solid color boss bar to a specified texture
  - `noTargetCollision (boolean)`: Disables collision with the enemies target
  - `fireImmunity (boolean)`: Prevents the enemy from catching on fire
  - `noDeathParticles`: Prevents enemy death particles from being created
  - `generalMoveRequirement (function)`: A function that return a Boolean which is ran before every attack, determining if the attack can be performed
  - `onSpawn (function)`: A function that is ran when the enemy spawns
- Boss attacks can now have requirement functions that return a Boolean that determines if an attack can be performed
- The `spawnEnemy` function now returns the enemy element
- dirVels can now be applied to fire

{cl}
# playtest17 - the update
## ADDITIONS
- **Explorable credits area**
  - Credits has been changed from a popup to an area you can explore
  - In this area you can interact and talk to the people who made the game
    - Currently, the only NPCs you can interact with are Fella and Buddy, more will be added later
  - This area is very much incomplete, so more things will be added later

- New challenges:
  - Go for a perfect!
    - After the player takes damage for the first time, the shop no longer appears.
  - Uncanny:
    - An uncanny cat slowly follows the player.
    - If the uncanny cat touches the player, they die instantly.

- New items:
  - Grip
    - +10% Accuracy
    - -5% Shot cooldown
  - Store credit
    - Gain +$3 when entering the shop
  - Coupon
    - -15% shop reroll price
  - Credit Card
    - +$5 interest cap
  - Hot Hands
    - Touching an enemy with your weapon deals +1 damage every tick
  - Sharp Ammo
    - Player projectiles gain a +2% chance to apply bleeding to enemies and deal 1.5x damage
  - Overstock
    - Gain +1 free shop reroll
  - Car Battery
    - Power items have a +1% chance to repeat its ability
  - Cannon Ball
    - +15 Damage
    - +5 Projectile size
    - +20 Projectile inaccuracy
    - -20% Projectile speed
    - +25% Shot cooldown
  - Bankruptcy Form
    - -75% Shot reroll price
  - Jumper Cables
    - Using a power item retriggers its effect +1 more times
  - Backpack
    - Allows the player to carry 2 power items
  - Drool
    - The player leaves a trail of poison fields, which mimic player projectile attributes
  - debread.space Sale
    - Sets shop reroll price to $5
    - All shop items become 50% cheaper

- New power items
  - Lucky Penny (Costs 15 POWER)
    - Has a 50% chance to double every pickup in the area, otherwise, it removes all pickups
  - Supermagnet (Reworked) (Costs 75 POWER)
    - Throws a supermagnet, which sticks to enemies, attracting nearby enemy projectiles
    - Enemy projectiles within its yellow circle can deal damage to other enemies
  - The D100 (Costs 100 POWER)
    - Rerolls all of the players items
  - Lightning Rod (Costs 40 POWER)
    - Deals 2500% of the players damage to a random enemy
    - If there are no enemies, the player is targeted instead
  - Egg (Chip character exclusive) (@chipsicle) (Costs 25 POWER)
    - Spawns a Chud Chip that attacks enemies, dealing 100% of your damage every 25 ticks
    - After 500 ticks, it explodes dealing 500% of your damage

- New player attributes:
  - `onShoot` (function): This function runs when the player shoots
  - `player.powerItemRepeatChance` (Num): Whenever the player uses their power items, it has this chance to retrigger
    - A chance above 100% can trigger multiple additional times
  - `player.powerItemRepeats` (Num): The amount of times the players power item retriggers once used
  - `player.interestCap` (Num): The max amount of money the player can get from interest
  - `player.couponBonus` (Num): The amount of money the player gains when entering the shop
  - `player.droolSize` (Num): Gives the player a trail of poison fields that mimic player bullet attributes
    - Larger value = poison field size
  - `player.canCarrySecondaryPowerItem` (Boolean): Allows the player to carry two power items
  - `shop.rerollPrice` (Num): The cost of rerolling the shop
  - `shop.priceMult` (Num): Multiplies the price of all shop items
  - `bullet.silentShot` (Boolean): Prevents SFX from playing once the player fires a projectile
  - `bullet.lockRot` (Boolean): Prevents rotation from being applied to projectiles
  - `cheats.invincible` (Boolean): Negates all damage to the player

- New projectile attributes:
  - `damageInterval` (Num): The amount of ticks between when the projectile can deal damage
  - `sharpChance` (Num): The chance for the projectile to apply bleeding to its target
  - `cannotBeParried` (Boolean): Prevents the player from being able to parry the projectile

- New enemy attributes:
  - `immune` (Boolean): Makes it so the enemy doesn't take damage
  - `armor` (Num): Reduces damage taken (Higher = Less damage)
  - `onPlayerCollision` (Function): This function runs when the enemy collides with the player
  - `phases` (Num) (Only for bosses): Specifies the amount of phases a boss has
  - `noKillBonus` (Boolean): Prevents the enemy from giving style bonuses when killed
  - `finishBossWave` (Boolean): Make it so when the enemy dies, it continues the waves, as if you killed a boss

- The tab now has a favicon
- Added a manifest.json
  - This allows for the game to be added to your taskbar and run in its own window
- New sandbox enemy: Mounted Weak Dummy

## CHANGES
- The player can now gain money bonuses when entering the shop
  - Max health bonus ($25): Given when the player enters the shop with max health
  - Store credit (Defined amount in player attributes): Given when the player enters the shop
  - Flawless ($50 + wave): Given when the player clears the five previous waves without taking damage
  - Boss kill ($25)
  - Interest ($ when the player last left the shop / 5, maxed out at interest cap): Given when the player enters the shop.
- The shop can now be rerolled by spending extra money
  - Every reroll increases the shop reroll price by 10%

- Altered Fella's Sniper weapon
  - Penetrating rounds are no longer supported with the new projectile system so the weapon now can apply bleeding instead
  - 5 max ammo -> 3 max ammo
- Erix (@erixswag) now has the 'Guitar' weapon
  - Fires music notes that play SFX
    - Currently, the only SFX it plays is the 'ahh' sound
- Changed DeBread's name
  - DeBread -> Bread
- Nyan now has a character description
- Changed The Horse's character stat ups
- Udev now always starts with a `projectile.speedDiv` of 1
- Chip now starts with the 'Egg' power item

- Renamed Helmet item:
  - Helmet -> Hard Hat
- Altered Skates item:
  - +3 Speed -> +2 Speed
  - -40% Friction -> -30% Friction
- Altered Raccoon Tail item:
  - Enabled penetrating rounds -> Hitting an enemy with a projectile has a +25% chance to apply bleeding and deal 2x damage
- The poop upgrade item now spawns plonks (@plinkel)
- Buffed Extra Mag power item
  - Costs 50 POWER -> Costs 20 POWER

- The pause menu now has a better stats menu
- The spider enemy no longer displays it's level next to it's health bar
- Buffed Sasha (500HP -> 750HP)
  - Sasha now has a second phase
- Nerfed Leech and Idol enemies. (25HP -> 20HP)
- Nerfed Pyromaniac enemy (75 Projectile damage -> 30 Projectile damage)
- Nerfed Walfling enemy
  - 75HP -> 50HP
  - 25t Projectile cooldown -> 50t Projectile cooldown
  - 10 Projectile speed -> 7 Projectile speed
  - 25 Projectile damage -> 10 Projectile damage
- Tammy and The Tutorialist now have death animations
- New bosses: Tammy, Ashton (@plinkel) and Jaden (@mlgperson)
- The Tutorialist now has two new attacks
- The player can now bleed
  - While bleeding, the player slowly takes damage over time
  - The only way to stop bleeding is to heal
- A damage popup now appears when meleeing an enemy
- If the player has any `weaponContactDamage` particles now appear on the players weapon
- When starting a run, the first wave now spawns after 25 ticks instead of instantly
- Projectiles can now have a third style (2) that makes it look like a poison field
- Split projectiles now inherit their style
- Pausing the game while in the sandbox or credits now has a pause menu label
- Redrew DeBread and Fella's large portrait textures (again)
- Redrew plonk's spritesheet (@plinkel)
  - The old texture will be availble as a skin once cosmetics are finished
- Changed the colors of Walf's large portrait texture to more closely match the spritesheets colors
- Changed the outlines on some characters large portrait textures to be more consistent
- Removed accuracy from the game over screen
- Looking at the error item in the collection tells what the upgrade does alongside the generated description

## BUG FIXES
- Particles are no longer rendered outside of the play area
- Fixed Chud Chip texture not rendering
- Bosses now are affected by the players enemy speed mult
- Fixed an issue where the `hideLevel` enemy attribute wouldn't work
- Fixed an issue where two or more waves would spawn at the same time
- Fixed an issue where the boss large portrait texture in the boss cutscene wouldn't render
- Fixed an issue where pressing the spacebar would sometimes vertically offset the game
- Opening the gamemode select menu now auto selects the players currently selected gamemode

## OTHER STUFF
- Implemented a dialogue system
- Bosses can now have phases, each phase having its own attack list
  - Currently Sasha is the only boss with phases
- Rewrittem `createPickup` function
- New `createFloorItem` function that creates a pickup that gives the player a specified item
- Refined the notes file
- Removed the todo file

{cl}
# playtest18
Small one today, I had to modify the way some data was stored for something I'm working on.

## ADDITIONS
- New power item: Blue Sharpie (Costs 25 POWER)
  - Throws a blue sharpie towards your cursor
  - The sharpie spawns several poison fields dealing +100% of your damage for 10 ticks
- Added an interactable Dottr in the credits area (@dottr)
  - They have no dialogue yet, it will be added later

## CHANGES
- Items in the collection now have an opening animation, similar to the shops upgrade appear animation
- The lectern in the credits area now has a new, larger texture
- Some items in the credits area now have a shorter interact range

## BUG FIXES
- Fixed an issue where leaving the credits while being within an interactable object would not get rid its `keydown` event listener, causing its popup to appear anytime you pressed E regardless if you are in the credits or not
- Fixed the Tesla Coil power item not display the correct POWER cost
- Unpausing in the credits area no longer decreases the area size

## OTHER STUFF
- All character data has been moved to a separate `characters.js` file

{cl}
# playtest19
## ADDITIONS
- 13 New music tracks by @thugshaker.com
- 10 New achievements
- All new character select menu
  - Some characters are now unlockable by completing achievements
  - You can now switch skins on select characters
- New character: FRIEND
- New upgrade: Incendiary Ammo
  - Player projectiles have a +5% chance to set enemies on fire
- New power item: Mace (Uses 75 POWER)
  - Throws a mace into the air that later lands where your crosshair was, dealing 10,000% of your damage at a single point.
- Two new credits areas
  - Musick room
  - Egg room
- New Boss Rush challenge
- New game over screen
- New player attributes:
  - `fireDamageMult (number)`: Multiplies the damage received by fire
  - `fireyAmmoChance (number)`: Gives a chance for player projectiles to be firey
- Added a couple more achievement textures
- Remade Fella's texture

## CHANGES
- Challenges are now 'mods' and multiple of them can now be selected at once
- Slip now starts with the ODST Pistol weapon. (@slip_racc)
- Buffed items:
  - Chalk: +0.5 Melee damage -> +1 Melee damage
  - Brass Knuckles: +2 Melee damage -> +5 Melee damage
  - Dagger: +2 HP gain -> +5 HP gain
  - Store Credit: +$3 Gained -> +$10 Gained
  - Credit Card: +$5 interest cap -> +$25 interest cap
- Altered Old Laptop item: Now only modifies bullet and melee values
- Buffed Wisp power item: Uses 75 POWER -> 25 POWER
- Nerfed elixirs:
  - Strength Elixir
    - +0.25 Multipliers -> +0.1 Multipliers
  - Gunslinger Elixir
    - +0.5 Damage multiplier -> +0.25 Damage multiplier
- Nerfed bomber enemy
  - 6 Speed -> 5.5 Speed
  - Now loses health over time
- The Blue Sharpie power item now has a texture
- Achievements that unlock something now has a lock (🔒) symbol
- Beer bottle, Molotov, The D6, and the D100 now have sound effects
- Pocket change power item now has less chance to spawn higher value coins
- Music tracks can no longer be selected in settings

## BUG FIXES
- Fixed an issue that wouldn't allow character perfection achievements to be claimed
- You can no longer fire projectiles, move, or pause while dead
- Fixed an issue where mythic items in the collection wouldn't have an animated border
- Items that would be useless for characters without a weapon (Walf, FRIEND) can no longer appear in the shop while not having a weapon

## OTHER STUFF
- Changed how player tags are stored
- SFX no longer play at all when the volume setting is set to 0
- Sound effects are now included in the debug UI

{cl}
# playtest20 - The Playtestening
## ADDITIONS
- The Tutorialist now has a second phase with all new attacks
- New Items:
  - Lucky Charm (Epic)
    - COMMON items appear +10% less
  - The Oracle (Mythic)
    - MYTHIC items appear +10% more
- New Power Item: Zenith (Mythic) (@thugshaker.com)
  - Uses 50 POWER
    - Spawns a sword the homes towards enemies, dealing 100% of your damage every 5 ticks and applies random effects.
    - After 750 ticks, the sword explodes, shooting several projectiles outwards.
- Tana (Boss) now has a unique death animation (@plinkel)
- New mod: Museum
  - Only MYTHIC items can appear in the shop
- New projectile attributes:
  - `ignoreSizeLimits (boolean)`: Sets whether or not projectiles can exceed the size limits
  - `maxSpeed (number)`: Sets the maximum speed of a projectile. Useful for projectiles that change speed using `speedDiv`
- The Explosive enemy now has a texture
- New sandbox tool that allows you to damage all enemies using a specified amount

## CHANGES
- Buffed Items:
  - Sharp Ammo
    - +2% Sharp chance -> +5% Sharp chance
  - Car Battery
    - +1% Repeat chance -> +2% Repeat chance
  - Raccoon Tail
    - Now gives +0.5 Damage multiplier
- Buffed Power Items:
  - Egg (Chip Exclusive Power Item)
    - Birds deal damage every 25 ticks -> Birds deal damage every 10 ticks
- Nerfed Power Items:
  - Blue Sharpie
    - Costs 25 POWER -> Costs 20 POWER
- You can now only use items, power items, and characters in the sandbox that you have unlocked
- FRIEND now has parasitic ammo and a longer weapon hold distance
- The Shotgun weapon (used by Ashton) has been nerfed (20 Bullet speed -> 15 Bullet speed)
- Exploding Tutorialist Servant and Tutorialist Death now have their enemy level hidden
- When Sasha enters phase 2, they now create an invisible explosion
- Bosses are now effected by enemy levels and level increases
  - This means that bosses have more HP over time
- Rewrote the player death animation (No more slowing down ticks :( )
  - This now shows selected mods and currently equipped character
- The uncanny cat in the uncanny mod now starts at [-500, -500] instead of [0, 0]
- Currently selected mods now appear next to the wave counter
- The achievements menu is now a prompt instead of a whole separate menu
- Removed the 'Play with previous settings' button from the game settings screen
- Removed score multipliers from mods
- The Mace power item can now deal damage to the player (@thugshaker.com)

## BUG FIXES
- Fixed some door collision issues in the credits area (@thugshaker.com)
- Fixed an issue that gave the player 10e67 damage delt after killing a boss
- Fixed Sasha's enrage particles looking odd
- Fixed slowing rounds (@plinkel !!!!)
- Fixed items in the game over screen not wrapping properly
- The player can no longer use the restart shortcut while they aren't alive
- Fixed an issue where the scrollbar in the collection menu on Chrome would cause items to wrap poorly
- Fixed an issue that caused Tutorialist death music to loop (@thugshaker.com)

## OTHER STUFF
- Item rarity weights in the shop can now be changed
- Enemy projectiles with more than 20 drill ticks now become transparent

{cl}
# playtest21
## ADDITIONS
- Luke & Mary character (@plinkel)
  - Two characters in one, one holds the weapon, one can melee.
- Hana character (@frommief)
- New items:
  - Lotus (UNCOMMON)
    - Gain +15HP when a wave spawns.
  - Mary Insurance (EPIC) (Luke & Mary exclusive)
    - Mary gains +1 contact damage
  - GS-VIRUS (MYTHIC)
    - Enemies burst into +3 projectiles on death.
    - These projectiles use player projectile attributes
  - Mary Duplicator (MYTHIC) (Luke & Mary exclusive)
    - Spawn an additional Mary
- New power items:
  - Mary's Epipen (Uses 75 POWER) (RARE) (Luke & Mary exclusive):
    - Revives and fully heals Mary.
  - Double Vision (Uses 100 POWER) (EPIC):
    - Duplicates all items in the shop.
  - R Key (Uses 125 POWER) (MYTHIC):
    - Kills all enemies on screen.
    - Sets wave to 0
    - Sets shop reroll price to $10
- New challenge: Cyberpunk (@thugshaker.com):
  - Bosses spawn every 10 waves
  - Max HP reduces by 5% every wave
  - Items in the shop cost 25% less
  - +1 Shop slot
- New enemies (kind of)
  - Shrapnel Explosive
    - Creates an explosion and a ring of particles when damaged.
  - Advanced Shrapnel Explosive
    - Creates an explosion and a ring of homing particles when damaged.
- New player attributes:
  - `waveHeal (number)`: Defines the amount of health the player gains when a new wave spawns.
  - `bossInterval (number)`: Defines the amount of waves between a boss spawning.
  - `maryContactDamage (number)`: Defines the amount of damage all Marys deal every tick to colliding enemies.
- New player events:
  - `onWaveIncrease`: Runs when the wave increases.
  - `leftClickEvents (array)`: All functions defined in here run every time the player left clicks.
  - `shootRequirement`: Runs before firing a weapon. If the function returns false, no projectiles will be fired.
- New projectile attributes:
  - `enemyBurst (number)`: Defines how many projectiles enemies burst into after they die.
  - `loops (number)`: Defines the amount of times projectiles can 'loop' the area. Meaning once the hit a wall, they teleport to the other side.
  - `shotParticles (Boolean)`: Determines if particles are made when the player fires their weapon.
- New ammo attributes:
  - `burstInterval (number)`: Defines how many ticks between the shots being fired for weapons that have burst rounds.
- New Reduce Explosion Effects setting
- New players will now be prompted to play the tutorial when clicking the play button for the first time.
- Walf has a new skin: flaW
- Added some more achievement textures

## CHANGES
- **Some bosses can now drop items**
  - Plonk has a 1% chance to drop the Used Needle.
  - Jaden has a 50% chance to drop the Dagger and a 2% chance to drop Sharp Ammo.
- Characters that have been beaten now will have a star appear next to their name in the character select menu.
- Floor items now have outlines showing their rarity.
- Made the lower power bar more visible.
- Projectiles no longer have CSS transitions.
- Parrying a projectile no longer multiplies its damage by 1.5 but instead adds the players melee damage to it.
- Nerfed Mutant enemy:
  - 10 Poison field tick rate -> 25 Poison field tick rate
- Nerfed Pryomaniac enemy (again):
  - 500HP -> 250HP
  - 30 projectile damage -> 25 projectile damage
- Buffed Light Ammo item:
  - Now gives -5% Shot cooldown.
- Changed Lucky Penny power item:
  - Uses 15 POWER -> Uses 30 POWER
  - Has a 50% to double pickups -> Has a 75% to double pickups
- Buffed Walfling power item:
  - Explodes after 300 ticks -> Explodes after 500 ticks
- Tick speed in the sandbox is now limited at 200ms.
- The Hide popup texts setting was moved to the performance settings tab.
- Increase the height of the achievements menu.
- Music volume is now at 10% by default.

## BUG FIXES
- Fixed an issue where completing wave 100 would not give the characters perfection achievement.
- Fixed the musick door in the credits not being visible.
- Fixed the chud chip texture not being visible.
- Fixed skins in the skin select menu not wrapping properly

{cl}
# playtest22
## ADDITIONS
- New character: Lore (@plagued_lore)
- New items:
  - Money Trough (EPIC):
    - Spawns a money trough that follows the player.
    - If it gets hit with a projectile twice, is spawns 5-10 random coins.
    - If you reach the shop without it breaking, gain money equal to your current wave *2.
  - Irish Brass Knuckles (MYTHIC):
    - Melees apply bleeding to enemies.
    - +0.5 Melee damage multiplier.
    - +7 Melee damage.
- New skins for Bread, Luke, and Walf.
- Added Plinkel in the credits, with a LOT of dialogue written @plinkel .
  - This also includes new dialogue portraits.
- New Stats menu.
- New 'RANDOM' button in the character select menu.
- Ashton, Lorna, and Tana are now locked behind achievements.
- Tana now has a character description.
- Added a few more achievement textures.
- Added some missing character credits.

## CHANGES
- Dummy sandbox enemies no longer give kill bonuses.
- Playing as Walf now changes all instances of money to waffles (🧇).
- Walfling now look towards the player's cursor.
- Buffed Golden Ammo item: (+1% chance -> +2% chance)
- Player projectile speed is now capped at 25.
- Player drool now has a tick rate dependent of the player's shot cooldown.
- Updated Dottr's large portrait texture (@dottr)

## BUG FIXES
- Achievement notifications now move out of the way when dialogue is being displayed.
- Character Completionist achievement now works.
- Fixed Extendo Grip texture (maybe??????)
- Fixed an issue where the tutorial warning popup wouldn't stop appear after telling it to shut up.
- R Key is no longer free.

## OTHER STUFF
- Completely rewrote the player damage function.
  - This fixes the player's hard damage.

{cl}
# playtest23
## ADDITIONS
- New Item: Rock Salt (Rare)
  - hitting an enemy with a projectile slows them down temporarily.
- New Power Item: CD (35 POWER) (Rare)
  - Throws a CD towards your cursor.
  - The CD bounces off of walls, deals 100% of your damage every 3 ticks and applies bleeding to colliding enemies.
- Lore now starts with the Keytar weapon. (@plagued_lore)
- The Walf character now has a unique death animation.
- New Accessibility settings for player and enemy projectile opacity.
- Remade coin textures. (I know the copper one looks like poop ill fix that later)
- New Disable CSS backdrop-filter setting (@mangodev)
  - Having a browser that doesn't support backdrop filters will have this on by default.

## CHANGES
- Radioactive ammo now gives -50% HP.
- Walfling now have shot particles.
- Pressing escape during dialogue now stops it.
- Character skins can now have descriptions.

## BUG FIXES
- Fixed a bunch of typos involving "their".
- Fixed Boss Rush mod not working correctly.
- Fixed an issue that allowed the player to spawn sandbox enemies outside of the sandbox.
- Fixed Plinkel's dialogue softlocking the game.
- Fixed missing Plinkel dialogue texture.
- Fixed an issue that caused the damage tool in the sandbox not to work.
- Having a completed achievement gain an unlockable in a following update now grants the player the missing award.
- Fixed an issue that caused the game to error when opening the stats menu with no upgrades bought.

{cl}
# playtest24
## ADDITIONS
- *Added an early version of the Sprint gamemode.*
  - Currently, achievements are disabled in this mode.
- New character skins for Ashton, Jaden, Phoenix, and Hana.

## CHANGES
- All boss death animations will no longer display health bars.
- Buffed Pringles Can Power Item: Deals 1,000% of your damage -> Deals 25,000% of your damage.
- Buffed Space Elixir: 2x cost increase -> 1.5x cost increase.
- Removed Test Boss. (RIP 😔)
- Buffed Ashtons projectiles.
- Player drool size damage interval is now effected by player shotooldown.

## BUG FIXES
- Fixed an issue where Tammy's death animation would display its damage taken.
- Fixed an issue that caused the Ashton boss to not fire any projectiles until they picked up the player.
- Fixed an issue where the canvas element for particles wouldn't scale with the area size.
- Shop reroll price now respects Walfs 🧇 currency.

## OTHER STUFF
- `player.onWaveIncrease` event is now an array you can append multiple functions to.
- Poison fields are now exclusively entities.
- Locked Items, Power Items, and Characters, can now be viewed and selected while devMode is on.

{cl}
# playtest25
## ADDITIONS
- New character: jasp ( @meowsloudly )
- New Power Item: Mysterious Goop (Epic) (0-100 POWER)
  - Triggers the effect of a random, non-mythic power item.
- Skipping a shop now grants a new money bonus when entering the next shop.
  - Skipping multiple shops in a row increases the bonus value.
- Healing now creates a popup text like it used to before the damage function rewrite.
- Added more stuff to the Sprint gamemode:
  - Reaching 100 POWER now spawns a mythic item.
  - Theres now a 5 minute timer that replaces the wave counter. When it reaches 0, the player dies.
- Added a new setting that disables poison field animations.
- Added a few more missing achievement textures.
- Selected mods now display in the game settings review tab.

## CHANGES
- **Completely remade status effects.**
- More characters have unlock requirements: Nyan, Jake, Glorp, and Tico.
- Slips weapon now has a unique reloading mechanic. ( @slip_racc )
- Altered some items:
  - Hard Hat now gives less max HP. (+20HP -> +10HP)
  - Mega Mushoom increases the players size less. (+15 -> +10)
  - Backpack no longer appears if the players selected character removes power items from the shop.
- Projectiles from the Blue Sharpie power item are now slower.
- Talking to Fella in the credits after talking to the man behind the tree triggers unique dialogue.
- The Tutorialist now hides the players health when they reach their second phase.
- The Tutorialist now increases the play area when spawned.
- The Tutorialist now spawns a random mythic item when killed.
- Decreased the minimum height of bossbars.
  - This makes it so more bossbars can be onscreen.
- Hovering over status effects now shows a description and its duration.
- Touching fire now gives the Fire status effect.
  - The longer you are colliding with fire, the longer the status effect lasts.
- Changed the restart shortcut from SHIFT+R to `.
- Removed the save warning in the main menu.
- The main menu music is no longer slowed down.
- The Sprint gamemode in the game settings menu is now marked as 'Beta'
- Changed a few instances of the name 'DeBread' to 'Fella'

## BUG FIXES
- Fixed some issues regarding health and immunity time.
- Fixed a bug that caused the player to skip a section of the tutorial.
- Fixed an issue where particles would disappear for a tick when the player is damaged.
- Pausing the game in the Sprint gamemode no longer shows the current wave.
- Fixed an issue where if the player hovers on thier power item in the shop, the tooltip would have incorrect positioning.

## OTHER STUFF
- Removed a ton of old commented out code and unimplemented features.

{cl}
# playtest26 - The Spooky Update
## ADDITIONS
- New character: Undead Bread
- New upgrade: Spooky Ammo (EPIC)
  - Bullets gain a +3% chance to spawn a random Candy when hitting an enemy.
- New power item: Candy Bucket (MYTHIC) (5 POWER)
  - Spawns a random Candy.
- New challenge: Spooky!
  - Enemies drop Candies which give the player random effects.
- Added a missing achievement texture.
- Added a wiki button in the main menu.
- Added a characters tab to the collection menu.

## CHANGES
- Fella, Crow, and udev are now unlockable.
- An enemy that is on fire now can catch other colliding enemies on fire.
- Radiant enemies' HP now scales quicker.
- Weapon shot cooldown is now a visible stat.
- Lucky Charm item now gives +1 Luck.
- Pepsi power item no longer has bullet size as a stat it can increase.
- Luke & Mary now start with the Mary's Epipen power item.
- The Tutorialist now starts with the Mysterious Goop power item.
- Added missing description for jas.
- Having a max ammo of Infinity now displays '∞'.
- Status effects no longer update while in the shop.
- Slightly altered Breads texture.

## BUG FIXES
- Fixed health healing items not updating the players health properly.
- Fixed upgrades that change the shop price not updating the shop when bought.
- Fixed an issue that caused POWER not to be lost when getting hit.
- Fixed some issues regarding character select pages not rendering properly.

## OTHER STUFF
- Parry particle color can now be changed.
- Weapon contact damage particle color can now be changed.
- Projectiles can now have an `onParry` and/or a `tick` event.
- Projectiles can now have the `noTextureOverlays` attribute.

{cl}
# playtest27 - The big one
## ADDITIONS
**- 50+ Consumables**
- New enemy: Experiment. (25 Credits)
  - A small, stationary enemy that bursts into many projectiles.
- New boss: CANCEROUS RODENT
- New items:
  - Wizard Hat (EPIC) ( @ghosty2468 )
    - +1 Projectile loops
    - +1 Projectile drill ticks
    - +25 Range
    - -25% Projectile damage multiplier
    - -50% Projectile damage
  - Pirate Shop Token (SANDBOX)
    - This item has a 1 in 137,500 chance to replace any shop item, making the entire shop free.
- New power items:
  - To-go Sack (UNCOMMON) (25 POWER)
    - Spawns a random food.
  - Booster Pack (RARE) (25 POWER)
    - Spawns a random card.
  - Glass Cannon (RARE) (75 POWER)
    - Creates a huge projectile that mimics player projectile attributes with 200x damage.
    - Lose 75HP
  - [Randomly Generated Name] (EPIC) (25 POWER)
    - Triggers the effect of a random, non-mythic Power Item or Consumable.
  - Sandevistan (MYTHIC) (0 POWER)
    - +12 CCM and gives an additional +4 every second used.
    - When active:
      - -85% Enemy speed
      - +10 Projectile damage multiplier
- New elixirs:
  - Clone Elixir:
    - Consumables gain a +10% chance to spawn of copy of itself when used.
  - Greed Elixir:
    - Waves drop +10% more money.
    - Enemies gain a +20% chance to drop a random coin on death.
- New mod: Drunk
  - Every wave gives the area distortion.
- New settings:
  - Show Style Bonuses (Off by default)
  - Dev Mode (Off by default)

## CHANGES
- Characters with no unique weapons or abilities have become skins of the new **YCH** character.
- Running Shows now increase player friction to counteract the Skates item.
- Steroids now give +7 Melee damage instead of +2.5 Projectile damage.
- Completely reworked the error item. (It's too complicated to explain here.)
- The Beer Bottle power item is now Uncommon instead of Rare.
- The Molotov power item is now Rare instead of Epic.
- The Pocket Change power item is now Uncommon instead of Common.
- The Poker Chip power item can now be used in the shop.
- The Lucky Penny power item now has a 50% chance to double pickups instead of a 75% chance.
- The Pringles Can power item now spawns 2-5 Pringles consumables.
- Ashtons and Lornas weapons now have unique SFX and have an area shake effect. ( @plinkel )
- Fella now starts with a random Card consumable.
- Nyan now starts with a random Tarot Card consumable. ( @nyanjakob )
- udev now starts with the Queen of ??? consumable. ( @udev21 )
- Removed SkillsUSA achievement.
- Ashton boss how gives the Headache status effect when throwing the player. ( @plinkel )
- Bossbars now position themselves in a way that doesn't obstruct the players view.
- The tutorial now goes over consumables.
- Updated Fella's large portrait texture (again).
- The tab icon now changes to the players selected character.
- The character select menu now shows what % of the character the player has unlocked.
- Slightly change the UI in the character select and game settings menus.
- New random items tool in the sandbox.

## BUG FIXES
- Fixed an issue where Tutorialist Servants would violently shake when the player pauses the game.
- Fixed an issue which caused Undead Bread's Souls to have 0 damage for certain enemies.
- Fixed bullet spin not working.
- Fixed the Light Ammo item not actually reducing player shot cooldown.
- Fixed an issue regarding radiation damage and immunity time.
- Fixed a bunch of typos.
- Fixed incorrect coloring on Bread's large portrait texture.
- Removed stray pixel on Lore's texture. ( @plagued_lore )
- The area can no longer be larger than the screen.
- Fixed an issue where changing a setting would cause player stats to be not rounded.

## OTHER STUFF
- All player events are now arrays.
  - This also includes new player events: `onDamage`, `onHeal`, `onEnemyDeath`, `onParry`, `onPickupCollected`, `onConsumableUse`, `onPowerItemUse`.
- Rewrote enemy positioning.
- Rewrote player looking directions.

{cl}
# playtest28 - P.I.G.S. Update
*A lot of data has been moved to changes were hard to track...*
## ADDITIONS
- New character: Sasha Smasher (By @redjive2 )
- New YCH Skin: Ollie ( @olliethebuck )
- New Item: Bean (UNCOMMON): Spawns a large poison field when the player takes damage.
- New Power Item: Kerenzikov (MYTHIC) (By @redjive2 )
  - Slows time relative to movement.
- Added new achievement textures.
- Some character skins now change the large portrait texture in the character select menu.
- New skin for Lore: Orange Lore ( @plagued_lore )
- Cancerous Rodent and Very Cancerous Rodent now have portrait textures.
- All bomb enemies now have new textures.
- Added the P.I.G.S emblem to the main menu.
- Added a new mobile incompatible page which the game automatically redirects to if the screen width is less than 500px.

## CHANGES
- Removed Weapon+ and Melee+ mods.
- Removed the carpet option from Fella's dialogue choices.
- Altered some existing dialogue.
- Altered some dialogue in the tutorial.
- Current wave and player stats are now hidden in the tutorial.
- New text appears when starting a dialogue sequence, letting the player know that [SPACE] is used to progress dialogue.
- Fixed character credit box not being sized properly.
- The default cursor is now hidden in-game.
- Electric candy now gives Statically Charged for a shorter amount of time. (300 ticks -> 80 ticks)
- Non-boss enemies in the sandbox menu now have rounded edges.
- The Auto Reload setting is now on by default.
- Reforatted a few power item descriptions.
- The Fool consumable can no longer appear in the shop if the player hasn't used any consumables that run.

## BUG FIXES
- Fixed the music freaking out during boss intro cutscenes.
- Fixed a bug that caused the game to crash when having a mod on that doesn't exist.
- Fixed a bug that caused the game to crash when the player starts the game with an achievement that no longer exists.
- Fixed a bug where the particle canvas wouldn't be scaled to fit the area properly when fighting The Tutorialist.
- Fixed items that remove/reroll the players items not giving back the selected characters default stats.
- The player now always starts at 100% HP.
- Fixed the error item's texture not displaying correctly as a floor item.
- Fixed some consumables not having working textures.

## OTHER STUFF
- Made a new `data` folder that has new files for game data. ( @redjive2 )
  - This slims down the large `game.js` file and makes the codebase easier to work with.
- Organized most of the textures in the `graphics` folder.
- Optimized the `updateArea` function.