const tutorialEnemies = {
    dummy0: {
        color: [255, 218, 169],
        credits: 0,
        size: 50,
        health: 100,
        speed: 0,
        mounted: true,
        hideLevel: true,

        onDeath: () => {
            player.tutorial.goalValue++
            updateTutorialGoal()
        }
    },
    dummy1: {
        color: [255, 218, 169],
        credits: 0,
        size: 50,
        health: Infinity,
        speed: 0,
        mounted: true,

        onMeleed: () => {
            if(player.tutorial.goalValue < 3) {
                player.tutorial.goalValue++
                updateTutorialGoal()
            }
        }
    },
    dummy2: {
        color: [255, 218, 169],
        credits: 0,
        size: 50,
        health: Infinity,
        speed: 0,
        mounted: true,

        projectile: {
            cooldown: 75,
            size: 10,
            damage: 0,
            speed: 4,
        },
    },
    dummy3: {
        color: [255, 218, 169],
        credits: 0,
        size: 50,
        health: Infinity,
        speed: 0,
        mounted: true,

        projectile: {
            cooldown: 40,
            size: 10,
            damage: 0,
            speed: 5,
        },
    }
}

const tutorial = [
    {
        text: 'Welcome to Goober Shooter 2! If you want to last long here, you\'ll need to understand the basic controls and fundamentals.',
        pos: [150,150],
        run: () => {
            DeBread.pauseInterval(1, true)
        }
    },
    {
        text: 'First of all, you need to know how to shoot your weapon. <strong>Left Click</strong> to fire a projectile at the dummy.',
        pos: [150,400],
        goalTarget: 10,
        goal: 'Fire projectiles',
        run: () => {
            player.stats.ammo.current = 10
            updateUI()
            spawnEnemy([400, doge('area').offsetHeight / 2], tutorialEnemies.dummy0, 0, 25)
            DeBread.pauseInterval(1, false)
        }
    },
    {
        text: 'Looks like you ran out of ammo. Press <strong>R</strong> to reload.',
        goalTarget: 1,
        goal: 'Reload using R',
    },
    {
        text: 'Great! Now that you have enough ammo, finish killing the dummy.',
        goalTarget: 1,
        goal: 'Kill the dummy',
        run: () => {
            modifyStat(['ammo','garandReload'], '=false')
        }
    },
    {
        text: 'Alright, see the box around your weapon? That\'s your <strong>Melee Hitbox</strong>.',
        run: () => {
            modifyStat(['melee','size'], '=50')
            modifyStat(['melee','damage'], '=20')
            modifyStat(['melee','cooldown'],'=25')
        }
    },
    {
        text: 'If enemies are within this box and you press <strong>F</strong>, you deal melee damage.',
    },
    {
        text: 'Try performing some melees on this dummy using the <strong>F</strong> key. <br><br><em style="color: grey">(And btw, you can move using WASD, if you haven\'t figured it out already...)</em>',
        goal: 'Perform melees',
        goalTarget: 3,
        run: () => {
            spawnEnemy([400, doge('area').offsetHeight / 2], tutorialEnemies.dummy1, 0, 25)
        }
    },
    {
        text: 'Performing a melee on a projectile deflects it towards your crosshair, dealing increased damage and becoming explosive. This is called a <strong>parry</strong>. Try it out! <br><i style="color: grey;">You can also parry your own projectiles!</i>',
        goal: 'Perform parries',
        goalTarget: 3,
        run: () => {
            elems.enemies.forEach(enemy => {enemy.data.kill()})
            spawnEnemy([400, doge('area').offsetHeight / 2], tutorialEnemies.dummy2, 0, 0)
        }
    },
    {
        text: 'Okay, let\'s move away from gameplay and focus on the <strong>Shop</strong>.',
        run: () => {
            elems.enemies.forEach(enemy => {enemy.data.kill()})
            modifyStat(['melee','cooldown'],'=75')
        }
    },
    {
        text: 'Enemies spawn in waves, increasing in difficulty over time.',
    },
    {
        text: 'Every five waves a <strong>Portal</strong> spawns, allowing you to visit the <strong>Shop</strong>.',
    },
    {
        text: 'Move into the portal to visit the <strong>Shop</strong>.',
        goal: 'Go into the portal',
        pos: [150,150],
        goalTarget: 1,
        run: () => {
            spawnPortal()

            //Hide shop buttons
            addStyles(doge('continueButton'), {
                opacity: '0',
                pointerEvents: 'none'
            })

            addStyles(doge('gameShopUpgradesButtons'), {
                opacity: '0',
                pointerEvents: 'none'
            })

            doge('gameShopContainer').style.pointerEvents = 'none'
        }
    },
    {
        text: 'This is the <strong>Shop</strong>. Waves drop coins based on how difficult they are. You can use these coins to buy different things:'
    },
    {
        text: '<strong>Items</strong> are permanent upgrades that modify your player stats.',
        run: () => {
            doge('gameShopUpgrades').children[0].style.outline = '2px solid white'
        }
    },
    {
        text: '<strong>Power items</strong> are multi-use items that can take <strong>POWER</strong> to use.',

        run: () => {
            doge('gameShopUpgrades').children[0].style.outline = '0px solid white'
            doge('gameShopUpgrades').children[1].style.outline = '2px solid white'
        }
    },
    {
        text: 'You can gain POWER by killing enemies, parrying enemy projectiles, or narrowly dodging enemy projectiles within your <strong>Graze Hitbox</strong>.'
    },
    {
        text: 'But watch out though! You lose some <strong>POWER</strong> when getting hit by an enemy!'
    },
    {
        text: '<strong>Elixirs</strong> are like items, but have stronger stat changes.',
        run: () => {
            doge('gameShopUpgrades').children[1].style.outline = '0px solid white'
            doge('gameShopUpgrades').children[2].style.outline = '2px solid white'
        }
    },
    {
        text: 'You can only have up to <strong>3</strong> unqiue elixirs in a run.',
    },
    {
        text: 'And consumables are single-use items that can be used in-game.',
        run: () => {
            doge('gameShopUpgrades').children[2].style.outline = '0px solid white'
            doge('gameShopUpgrades').children[3].style.outline = '2px solid white'
        }
    },
    {
        text: 'Here\'s some money, try buying some items from the shop!',
        goal: 'By items',
        goalTarget: 4,
        
        run: () => {
            player.getMoney(150)
            doge('gameShopContainer').style.pointerEvents = 'unset'
            doge('gameShopUpgrades').children[3].style.outline = '0px solid white'
        }
    },
    {
        text: 'When you\'re done shopping, you can click the <strong>Continue</strong> button to start the next set of waves.',
        goal: 'Leave the shop',
        goalTarget: 1,

        run: () => {
            addStyles(doge('continueButton'), {
                opacity: '1',
                pointerEvents: 'unset'
            })
        }
    },
    {
        text: 'Let\'s try to use your power item.'
    },
    {
        text: 'Power items take POWER to use. You can see how much power you have by the bar underneath your health bar.'
    },
    {
        text: 'As said before, you can gain POWER by parrying bullets, killing enemies, or narrowly dodging enemy projectiles within your <strong>Graze Hitbox</strong>.'
    },
    {
        text: 'Try gaining power by dodging projectiles within your <strong>Graze Hitbox</strong>.<br><i style="color: grey;">Does this look familiar?</i>',
        
        goal: 'Graze enemy projectiles',
        goalTarget: 15,

        run: () => {
            spawnEnemy([400, doge('area').offsetHeight / 2], tutorialEnemies.dummy3, 0, 25)
            player.getPower(15)
            player.stats.player.powerGainMult = 1.5
        }
    },
    {
        text: 'Nice! Now you have enough POWER to use your power item.',

        run: () => {
            elems.enemies.forEach(enemy => {enemy.data.kill()})
        }
    },
    {
        text: 'Use your power item by pressing <strong>Q</strong>',
        goal: 'Use your power item',
        goalTarget: 1,

        run: () => {
            player.canUsePowerItem = true
            
            if(player.power < 30) {
                player.getPower(-9999)
                player.getPower(30)
            }
        }
    },
    {
        text: 'Nice, now that you know how to use your <b>Power Item</b>, let\'s use your consumable.'
    },
    {
        text: 'Press <b>C</b> to use your consumable.',
        goal: 'Use your consumable',
        goalTarget: 1,
        
        run: () => {
            player.damage(50)
            player.canUseConsumable = true
        }
    },
    {
        text: 'Dang that was tough wasn\'t it'
    },
    {
        text: 'And hey, before you leave, if the game is too small, you can use <code>CTRL+</code> or <code>CTRL+Scroll Up</code> to zoom in.'
    },
    {
        text: 'Another thing, make sure to check out the sandbox to figure out how certain items interact with one another!'
    },
    {
        text: 'It\'s a good learning experience!' 
    },
    {
        text: 'Anyways thats about it for the basics! You\'ll learn more advanced things as you play through the game.'
    },
    {
        text: 'Have fun!',
    },
    {
        text: 'Byeeee!!!!!',
        run: () => {
            player.alive = false
            e.gameActive = false
            saveData.gameSettings.gamemode = 0
            saveData.tutorialBeat = true
            openMenu('main')
            save()

            if(e.gameUpdates <= 1500) {
                getAchievement('Knowledgeable')
            }
        }
    }
]

let tutorialistInterval
function tutorialistTalk(text, pos, useRight) {
    doge('tutorialistDialogue').innerHTML = text

    if(pos) {
        addStyles(doge('tutorialist'), {
            left: pos[0]+'px',
            top: pos[1]+'px'
        })
        
        if(useRight) {
            addStyles(doge('tutorialistDialogueContainer'), {
                left: pos[0] - doge('tutorialistDialogueContainer').offsetWidth+'px',
                top: pos[1]+'px'
            })
        } else {
            addStyles(doge('tutorialistDialogueContainer'), {
                left: pos[0] + doge('tutorialist').offsetWidth + 10 +'px',
                top: pos[1]+'px'
            })
        }
    }
}

function updateTutorialGoal() {
    doge('tutorialGoalProgress').style.width = player.tutorial.goalValue / player.tutorial.goal * 100 + '%'
    doge('tutorialGoalCount').innerText = `${player.tutorial.goalValue}/${player.tutorial.goal}`

    if(player.tutorial.goalValue >= player.tutorial.goal) {
        setTimeout(() => {        
            progressTutorial()
        }, 1000);
    }
}

function progressTutorial() {
    if(saveData.gameSettings.gamemode === 3) {
        player.tutorial.stage++
        const stage = tutorial[player.tutorial.stage]
    
        if(stage.run) stage.run()
    
        if(stage.goalTarget) {
            player.tutorial.goal = stage.goalTarget
            player.tutorial.goalValue = 0
            doge('tutorialGoal').style.display = 'flex'
            doge('tutorialGoalProgress').style.width = player.tutorial.goalValue / player.tutorial.goal * 100 + '%'
            doge('tutorialGoalCount').innerText = `${player.tutorial.goalValue}/${player.tutorial.goal}`
            doge('tutorialGoalText').innerText = stage.goal
    
            doge('tutorialSpace').style.display = 'none'
        } else {
            doge('tutorialSpace').style.display = 'unset'
            doge('tutorialGoal').style.display = 'none'
            player.tutorial.goal = undefined
        }
    
        tutorialistTalk(stage.text, stage.pos)
    }
}