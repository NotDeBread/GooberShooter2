const e = {
    keysDown: [],
    cursorPos: [0,0],
    relCursorPos: [0,0],
    gameActive: false,
    gameUpdates: 0,
    gameUpdateInterval: 20,
    gamePaused: false,

    mouseDown: [false,false]
}

const defaultSaveData = {
    selectedCharacter: 'debread',
    selectedSkin: -1,
    firstLogin: false,
    tutorialBeat: false,

    selectedChallenges: [],

    settings: {
        //General
        showGameQuitWarning: true,
        showPowerItemWarning: true,
        showGameOverflow: true,
        skunkMode: false,
        autoReload: false,
        debug: false,

        //Customization
        showStyleBonuses: false,
        playerProjectileOpacity: 1,
        enemyProjectileOpacity: 1,
        
        //Performance
        weaponEasing: true,
        enemyEasing: true,
        hidePopupTexts: false,
        reduceExplosionEffects: false,
        disableBackdropFilters: false,
        disablePoisonFieldAnimations: false,
        particles: true,
        particleLimit: 5000,
        
        //Sound
        musicVolume: 0.1,
        sfxVolume: 0.1,
        disableAmenBreak: false,
        
        //Fun
        enemyVoiceLines: 'none',
        consumableVoiceLines: 'none',
        announceCharacter: false,

        //Account
        devMode: false,
    },

    gameSettings: {
        gamemode: 0,
    },

    keybinds: {
        moveUp: 'w',
        moveLeft: 'a',
        moveRight: 'd',
        moveDown: 's',
        reload: 'r',
        powerItem: 'q',
        melee: 'f',
        consumable: 'c'
    },

    stats: {
        list: {
            Enemies_Killed: 0,
            Times_Died: 0,
            Times_Rerolled: 0,
            egg: 0,
            foodItemsBought: 0,
            candiesPickedUp: 0,
        },
        collection: {
            items: [],
            powerItems: [],
            elixirs: [],
            consumables: []
        },
        unlocked: {
            items: [],
            powerItems: [],
            elixirs: [],
            characters: []
        },
        charactersBeaten: []
    },
    achievements: [],
    items: []
}

//Save updater, by RedJive2
function fillInto(a, b) {    
    if (typeof a !== 'object' || typeof b !== 'object') {
        throw new Error("a and b must be object, but got " + String(a) + " and " + String(b) + " (merge)")
    }
 
    for (const k in b) {
        if (typeof b[k] === 'object' && k in a) {
            fillInto(a[k], b[k])
        } else if (!(k in a)) {
            a[k] = b[k]
        }
    }
} 
const saveData = JSON.parse(localStorage.getItem("GooberShooter2Save")) ?? defaultSaveData
fillInto(saveData, defaultSaveData)

function save() {
    localStorage.setItem("GooberShooter2Save", JSON.stringify(saveData))
    console.log(`Game saved.`)
}

function deleteSave() {
    localStorage.removeItem("GooberShooter2Save", JSON.stringify(saveData))
    window.location.reload()
}

document.addEventListener('keydown', ev => {
    const key = ev.key.toLowerCase()
    if(!e.keysDown.includes(key)) {
        e.keysDown.push(key)
    }

    if(key === 'escape') {
        if(doge('promptContainer').style.display === 'flex') {
            closePrompt()
        } else if(e.gameActive) {
            pauseGame()
        }
    }

    if(key === 'tab') {
        ev.preventDefault()
    }
})

document.addEventListener('keyup', ev => {
    const key = ev.key.toLowerCase()
    if(e.keysDown.includes(key)) {
        e.keysDown.splice(e.keysDown.indexOf(key),1)
    }
})

document.addEventListener('mousemove', ev => {
    e.cursorPos[0] = ev.x
    e.cursorPos[1] = ev.y

    e.relCursorPos[0] = ev.x - doge('area').getBoundingClientRect().left
    e.relCursorPos[1] = ev.y - doge('area').getBoundingClientRect().top
})

//Disable context menu
document.addEventListener('contextmenu', ev => {ev.preventDefault()})

const popupTextBase = document.createElement('span')
addStyles(popupTextBase, {
    position: 'absolute',
    fontWeight: '700',
    filter: 'drop-shadow(0px 0px 5px black)',
    animation: 'popupMove 2s ease-out 1 forwards',
    color: 'transparent',
    translate: '-50% -50%',
    textAlign: 'center',
    lineHeight: '1',
    zIndex: 10,
})

function createPopupText(text, pos) {
    const popup = popupTextBase.cloneNode()
    popup.classList.add('popup')
    
    popup.style.setProperty('--popupX', `${DeBread.randomNum(-25,25)}px`)
    popup.style.setProperty('--popupY', `${DeBread.randomNum(-25,25)}px`)
    popup.style.setProperty('--popupRot', `${DeBread.randomNum(-25,25)}deg`)
    
    popup.innerText = text

    addStyles(popup, {
        left: pos[0] - popup.offsetWidth / 2+'px',
        top: pos[1] - popup.offsetHeight / 2+'px',
    })

    setTimeout(() => {
        popup.remove()
    },  2000);

    if(doge('area').querySelectorAll('.popup').length > 50) {
        doge('area').querySelectorAll('.popup')[0].remove()
    }

    if(saveData.settings.hidePopupTexts) {
        popup.style.display = 'none'
    }

    return popup
}

const particleBase = document.createElement('div')
particleBase.classList.add('particle')
let particleCount = 0

function createParticles(pos, count, size, dis, duration, timingFunction, styles) {
    if(particleCount <= 100 && saveData.settings.particles) {
        for(let i = 0; i < count; i++) {
            const particle = particleBase.cloneNode()
            particle.style.setProperty('--particleDuration',duration + 'ms')
            const randomAngle = DeBread.randomNum(0,2*Math.PI,3)
            particle.style.setProperty('--particleX', Math.cos(randomAngle)*DeBread.randomNum(dis[0],dis[1])+'px')
            particle.style.setProperty('--particleY', Math.sin(randomAngle)*DeBread.randomNum(dis[0],dis[1])+'px')

            particle.style.setProperty('--particleTimingFunction', timingFunction)
            
            addStyles(particle, {
                left: pos[0] + 'px',
                top: pos[1] + 'px',
                width: size+'px',
                height: size+'px'
            })
            addStyles(particle, styles)
    
            doge('area').append(particle)
            particleCount++
    
            setTimeout(() => {
                particle.remove()
                particleCount--
            }, duration);
        }
    }
}

let hitstopActive = false
function hitstop(length) { //Completely broken for some reason
    if(!hitstopActive) {
        console.log('stop!')
        DeBread.easeShake(doge('area'), e.gameUpdateInterval, 5, 1)
        DeBread.pauseInterval(1, true)
        hitstopActive = true

        setTimeout(() => {
            hitstopActive = false  
            DeBread.pauseInterval(1, false)
        }, length);
    }
}

function tooltip(pos, title, tags, desc, price) {
    doge('tooltip').style.opacity = '1'

    doge('tooltipTitle').innerText = title
    doge('tooltipBody').innerHTML = desc
    doge('tooltipBody').style.maxWidth = '300px'

    doge('tooltipTags').innerHTML = ''
    for(const tag of tags) {
        const div = document.createElement('div')
        div.classList.add('tooltipTag')
        div.innerHTML = tag.text
        div.style.background = tag.col

        doge('tooltipTags').append(div)
    }

    if(price) {
        doge('tooltipPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(price))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
    } else {
        doge('tooltipPrice').innerText = ''
    }

    addStyles(doge('tooltip'), {
        left: pos[0] - doge('tooltip').offsetWidth / 2 +'px',
        top: pos[1]+'px'
    })

    function fixPos() {
        if(doge('tooltip').getBoundingClientRect().right > window.innerWidth) {
            doge('tooltip').style.left = window.innerWidth - doge('tooltip').offsetWidth + 'px'
        }

        if(doge('tooltip').getBoundingClientRect().left < 0) {
            doge('tooltip').style.left = '0px'
        }
    
        if(doge('tooltip').getBoundingClientRect().bottom > window.innerHeight) {
            doge('tooltip').style.top = window.innerHeight - doge('tooltip').offsetHeight + 'px'
        }
    } fixPos()
    requestAnimationFrame(fixPos)

    if(player.stats.misc.areaDistortion > 0) {
        doge('tooltipBody').style.filter = `blur(${Math.min(player.stats.misc.areaDistortion, 30) / 10}px)`
        doge('tooltipTitle').style.filter = `blur(${Math.min(player.stats.misc.areaDistortion, 30) / 10}px)`
    } else {
        doge('tooltipBody').style.filter = `none`
        doge('tooltipTitle').style.filter = `none`
    }
}

function openPrompt(title, body, buttons, size) {
    doge('promptContainer').style.display = 'flex'
    doge('promptTitle').innerText = title
    if(typeof body === 'string') {
        doge('promptBody').innerHTML = body
    } else {
        doge('promptBody').innerHTML = ''
        doge('promptBody').append(body)
    }
    doge('promptButtons').innerHTML = ''

    if(size) {
        doge('prompt').style.width = size[0] + 'px'
        doge('prompt').style.height = size[1] + 'px'
    } else {
        doge('prompt').style.width = '300px'
        doge('prompt').style.height = '200px'
    }

    for(const key in buttons) {
        const button = document.createElement('button')
        button.innerText = buttons[key].text
        button.onclick = () => {buttons[key].onclick()}

        doge('promptButtons').append(button)
    }
}

function closePrompt() {
    doge('promptContainer').style.display = 'none'
}

document.querySelectorAll('help').forEach(elem => {
    elem.onmouseenter = () => {
        const rect = elem.getBoundingClientRect()
        tooltip([rect.left,rect.bottom],elem.getAttribute('header'),[],elem.getAttribute('content'))
    }

    elem.onmouseleave = () => {
        doge('tooltip').style.opacity = '0'
    }
})

function updateCharacterSelectStats(character, box) {
    const rect = box.getBoundingClientRect()

    let tooltipWidth = '300px'
    if(character.pros || character.cons || character.info) {
        tooltipWidth = '500px'
    }

    tooltip([rect.left + box.offsetWidth / 2,rect.bottom + 25],character.name, [{text: character.tagList[0].text, col: character.tagList[0].col}], 
        `
        <div style="width: ${tooltipWidth}; margin-top: 5px;">
            ${character.desc ?? ''}
            <div style="display: flex; gap: 5px; width: 100%;">
                <div id="characterStatsCharacterContainer" style="height: 100%; width: 100%;">
                    <em style="color: grey; font-size: 0.75em;">CHARACTER</em>
                    <div id="characterStatsCharacterStats"></div>
                </div>
                <div id="characterStatsWeaponContainer" style="height: 100%; width: 100%;">
                    <em style="color: grey; font-size: 0.75em;">WEAPON</em>
                    <div id="characterStatsWeaponTitleContainer">
                        <img src="graphics/weapons/sniper.png" id="characterStatsWeaponImg">
                        <span id="characterStatsWeaponName">Sniper</span>
                    </div>
                    <div id="characterStatsWeaponDescContainer">
                        <em id="characterStatsWeaponDesc">Long range doodad bla bla more text</em>
                    </div>
                    <div id="characterStatsWeaponStats"></div>
                </div>
            </div>
        </div>
        `
    , undefined)
    
    doge('tooltipBody').style.maxWidth = tooltipWidth

    doge('characterStatsWeaponName').innerText = character.weapon.name
    doge('characterStatsWeaponDesc').innerHTML = character.weapon.desc
    doge('characterStatsWeaponImg').src = `graphics/weapons/${character.weapon.name.toLowerCase().replaceAll(' ','_')}.png`

    doge('characterStatsWeaponStats').innerHTML = ''
    doge('characterStatsCharacterStats').innerHTML = ''
    let statAnimDelay = 0

    if(!character.info && !character.pros) {
        doge('characterStatsCharacterContainer').style.display = 'none'
    } else {
        doge('characterStatsCharacterContainer').style.display = ''
        
        if(character.pros) {
            for(let i = 0; i < character.pros.length; i++) {
                const stat = document.createElement('div')
                stat.classList.add('characterStatsStat')
                stat.style.animation = `statIn 500ms ease-out ${statAnimDelay}ms 1 forwards`
                stat.innerHTML = `
                <img src="graphics/ui/arrowup.png">
                <span>${character.pros[i]}</span>
                `
                
                doge('characterStatsCharacterStats').append(stat)
                
                statAnimDelay += 50
            }
        }

        if(character.cons) {
            for(let i = 0; i < character.cons.length; i++) {
                const stat = document.createElement('div')
                stat.classList.add('characterStatsStat')
                stat.style.animation = `statIn 500ms ease-out ${statAnimDelay}ms 1 forwards`
                stat.innerHTML = `
                <img src="graphics/ui/arrowdown.png">
                <span>${character.cons[i]}</span>
                `
                
                doge('characterStatsCharacterStats').append(stat)
                
                statAnimDelay += 50
            }
        }

        if(character.info) {
            const span = document.createElement('span')
            span.innerHTML = character.info
    
            doge('characterStatsCharacterStats').append(span)
        }
    }
    for(let i = 0; i < character.weapon.pros.length; i++) {
        const stat = document.createElement('div')
        stat.classList.add('characterStatsStat')
        stat.style.animation = `statIn 500ms ease-out ${statAnimDelay}ms 1 forwards`
        stat.innerHTML = `
            <img src="graphics/ui/arrowup.png">
            <span>${character.weapon.pros[i]}</span>
        `

        doge('characterStatsWeaponStats').append(stat)

        statAnimDelay += 50
    }
    for(let i = 0; i < character.weapon.cons.length; i++) {
        const stat = document.createElement('div')
        stat.classList.add('characterStatsStat')
        stat.style.animation = `statIn 500ms ease-out ${statAnimDelay}ms 1 forwards`
        stat.innerHTML = `
            <img src="graphics/ui/arrowdown.png">
            <span>${character.weapon.cons[i]}</span>
        `

        doge('characterStatsWeaponStats').append(stat)

        statAnimDelay += 50
    }
}

let characterArray = []
for(const key in characters) {
    characterArray.push(key)
}

const challenges = {
    high_stakes: {
        name: 'High Stakes',
        desc: `
            <cg>+50</cg> Luck<br>
            <cg>+1</cg> Shop slot<br>
            <cg>+2</cg> Shop rerolls<br>
            <cp>+$1,000</cp><br>
            Shop opens immediately<br>
            <cb>+50</cb> Enemy level
        `,

        apply: () => {
            modifyStat(['shop','luck'], '+=50')
            modifyStat(['shop','upgrades'], '+=1'),
            modifyStat(['shop','rerolls'], '+=2'),
            player.getMoney(1000)
            modifyStat(['enemy','levelIncrease'], '+=50')
            openShop()
        }
    },
    poverty: {
        name: 'Poverty',
        desc: `
            Waves no longer drop money.<br>
            Enemies no longer increase level<br>
            <cp>+$250</cp>
        `,

        apply: () => {
            player.getMoney(250)
            modifyStat(['enemy','levelIncrease'], '=-500')
            modifyStat(['misc','waveMoneyMult'], '=0')
        }
    },
    itemless: {
        name: 'Itemless',
        desc: `
            Items no longer appear in the shop.
        `,

        apply: () => {
            modifyStat(['shop','upgrades'], '=0')
        }
    },
    weapon_plus: {
        name: 'Weapon+',
        desc: `
            <cg>+25</cg> Damage<br>
            <cb>0</cb> Melee size<br>
            <cb>0</cb> Melee damage<br>
            Parrying a bullet deals <cb>25</cb> damage
        `,

        apply: () => {
            modifyStat(['bullet','damage'], '+=25')
            modifyStat(['melee','size'], '=0')
            modifyStat(['melee','damage'], '=0')
            modifyStat(['player','parryHeal'], '=-25')
        }
    },
    melee_plus: {
        name: 'Melee+',
        desc: `
            <cg>+25</cg> Melee damage<br>
            <cg>+15</cg> Melee size<br>
            <cb>0</cb> Max ammo<br>
            <cb>-25</cb> Damage<br>
            Hitting an enemy with a projectile heals <cb>25</cb>HP to the enemy
        `,
        
        apply: () => {
            modifyStat(['melee','damage'], '+=25')
            modifyStat(['melee','size'], '+=15')
            modifyStat(['ammo','max'], '=0')
            modifyStat(['bullet','damage'], '=-25')
        }
    },
    abstract: {
        name: 'Abstract',
        desc: `
            Enemies spawn with random widths and heights.<br>
            Only the <strong>error</strong> item can appear in the shop.<br>
            <br>
            <em style="color: grey;">April Fools 2026</em>
        `,
    },
    hidden: {
        name: 'Hidden',
        desc: `
            Enemies become invisible after spawning
        `,
    },
    wheelchair: {
        name: 'Wheelchair',
        desc: `
            <cg>+50</cg> ammo<br>
            <cb>+10</cb> Recoil<br> 
            <cb>0</cb> Speed
        `,
        
        apply: () => {
            modifyStat(['ammo','max'],'+=50')
            modifyStat(['bullet','recoil'], '+=10')
            modifyStat(['player','speed'], '=0')
        }
    },
    skillsUSA: {
        name: 'SkillsUSA Judge Mode',
        desc: `
            <cg>+Infinity</cg> Max Ammo<br>
            <cg>+100</cg> Max HP<br>
            <cg>+100</cg> Melee Damage<br>
            <cg>-90%</cg> Melee Cooldown<br>
            <cg>+100</cg> Luck<br>
            <cg>+900</cg> Max POWER<br>
            <cg>+5</cg> POWER gain multiplier<br>
            <cg>+2</cg> Shop slots<br>
            <cg>+Infinity</cg> Shop rerolls<br>
            <cp>+$Infinity</cp><br>
            <br>
            +Enemies no longer increase level<br>
            +Regular reminders appear telling how to parry<br>
            +Get complimented when successfully performing a parry<br>
        `,
        
        apply: () => {
            modifyStat(['player','maxHealth'],'+=100')
            modifyStat(['melee','damage'],'+=100')
            modifyStat(['melee','cooldown'],'*=0.1')
            modifyStat(['ammo','max'],'=Infinity')
            modifyStat(['player','powerGainMult'], '+=5')
            modifyStat(['player','maxPower'], '+=900')
            modifyStat(['shop','luck'],'+=100')
            modifyStat(['shop','upgrades'],'+=2')
            modifyStat(['shop','rerolls'],'=Infinity')

            modifyStat(['enemy','levelIncrease'],'=-Infinity')
            player.getMoney(Infinity)
        }
    },
    spontaneous: {
        name: 'Spontaneous',
        desc: `
            Waves have <cb>0</cb> cooldown
        `,
        
        apply: () => {
            modifyStat(['misc','waveInterval'],'=10')
        }
    },
    greed: {
        name: 'Greed',
        desc: `
            Hitting an enemy with a bullet has a <cg>25%</cg> chance to spawn 1 random coin<br>
            Waves no longer spawn money
        `,
        
        apply: () => {
            modifyStat(['bullet','coinChance'],'=25')
            modifyStat(['misc','waveMoneyMult'],'=0')
        }
    },
    perfect: {
        name: 'Go for a perfect!',
        desc: `
            After the player takes damage for the first time, the shop no longer appears.
        `,
    },
    uncanny: {
        name: 'Uncanny',
        desc: `
            An uncanny cat slowly follows the player.<br>
            If the uncanny cat touches the player, they die instantly.<br>
            <br>
            <em style="color: grey;">Try out Uncanny Cat Golf!</em>
        `,
    },
    boss_rush: {
        name: 'Boss Rush',
        desc: `
            A boss spawns every wave instead of enemies.
        `,
    },
    cyberpunk: {
        name: 'Cyberpunk',
        desc: `
            Bosses spawn every <cb>15</cb> waves.<br>
            Max HP starts at <cg>125%</cg>, but reduces by <cb>5%</cb> every wave.<br>
            Items in the shop cost <cg>20%</cg> less.<br>
            <cg>+2</cg> Shop slots.<br>
            Makes power items much more common.
        `,

        apply: () => {
            modifyStat(['player', 'maxHealth'], '*=1.25')
            player.health = player.stats.player.maxHealth
            
            player.onWaveIncrease.push(() => {
                modifyStat(['player','maxHealth'],'*=0.95')
                updateUI()
            })
            
            player.bossInterval = 15
            modifyStat(['shop','priceMult'],'=0.8')
            modifyStat(['shop', 'upgrades'], '+=2')

            player.shopWeights[1] += 15
        }
    },
    museum: {
        name: 'Museum',
        desc: `
            Only <div class="tooltipTag" style="background: linear-gradient(to left, rgba(64, 155, 158, 1), rgba(134, 68, 172, 1)); display: inline;">MYTHIC</div> items can appear in the shop.
        `,

        apply: () => {
            player.shopWeightMults = [0,0,0,0,1]
        }
    },
    classic: {
        name: 'Classic',
        desc: `
            +Enemies no longer increase level
            +Everything in the shop becomes <cg>free</cg><br>
            +Buying an item closes the shop
        `,

        apply: () => {
            modifyStat(['enemy','levelIncrease'],'=-Infinity')
        }
    },
    spooky: {
        name: 'Spooky!',
        desc: `
            Enemies can drop <cc>Candies</cc> that give the player special status effects.
            <br>
            <em style="color: grey;">Halloween 2026</em>
        `,

        apply: () => {
            modifyStat(['enemy','candyChance'],'=125')
        }
    },
    drunk: {
        name: 'Drunk',
        desc: `
            Every wave gives the area <b>distortion</b>.
        `,

        apply: () => {
            player.onWaveIncrease.push(() => {
                player.stats.misc.areaDistortion += 0.5
            })
        }
    },
}

//Achievement Difficulties
//0: All information shown
//1: Achievement is visible, description is replaced with '???'
//2: Achievement is not visible until it is unlocked.

const achievements = {
    First_Blood: {
        name: 'First Blood',
        desc: 'Kill an enemy.',
        difficulty: 0,
    },
    Murderer: {
        name: 'Murderer',
        desc: 'Kill 25 enemies.',
        difficulty: 0,
    },
    Blood_Thirsty: {
        name: 'Blood Thirsty',
        desc: 'Kill 100 enemies.',
        difficulty: 0,
    },
    Serial_Killer: {
        name: 'Serial Killer',
        desc: 'Kill 1,000 enemies.',
        difficulty: 0,
    },
    Anarchist: {
        name: 'Anarchist',
        desc: 'Kill 5,000 enemies.',
        difficulty: 0,
    },
    Paint_the_World_Red: {
        name: 'Paint the World Red',
        desc: 'Kill 10,000 enemies.',
        difficulty: 0,
    },
    Cooked: {
        name: 'Cooked',
        desc: 'Deal over 100 damage at once with a single projectile.',
        difficulty: 0,
        unlockType: 'Item',

        unlock: {
            type: 'Item',
            name: 'Red Mushroom',
            src: 'graphics/upgrades/red_mushroom.png',
            data: upgrades[2].red_mushroom
        },

        run: () => {
            if(!saveData.stats.unlocked.items.includes('red_mushroom')) {
                saveData.stats.unlocked.items.push('red_mushroom')
            }
        }
    },
    Stylish: {
        name: 'Stylish',
        desc: 'Parry a projectile.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Feedbacker',
            src: 'graphics/upgrades/feedbacker.png',
            data: upgrades[1].feedbacker
        },

        run: () => {
            unlock('items',upgrades[1].feedbacker,'feedbacker')
        }
    },
    Intentional_Game_Design: {
        name: 'Intentional Game Design',
        desc: 'Parry a player projectile.<br><em style="color: grey; font-size: 0.75em;">may be an ULTRAKILL reference...</em>',
        difficulty: 1,

        unlock: {
            type: 'Item',
            name: 'Knuckleblaster',
            src: 'graphics/upgrades/knuckleblaster.png',
            data: upgrades[2].knuckleblaster
        },

        run: () => {
            unlock('items',upgrades[2].knuckleblaster,'knuckleblaster')
        }
    },
    Greed: {
        name: 'Greed',
        desc: 'Have $1,000 in a run.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Golden Ammo',
            src: 'graphics/upgrades/golden_ammo.png',
            data: upgrades[3].golden_ammo
        },

        run: () => {
            unlock('items',upgrades[3].golden_ammo,'golden_ammo')
        }
    },
    Rebrand: {
        name: 'The rebrand is real',
        desc: 'Die while playing as Bread.',
        difficulty: 0,

        unlock: {
            type: 'Character',
            name: 'Fella',
            src: 'graphics/characters/fellaPortrait.png',
            data: characters.fella
        },

        run: () => {
            unlock('characters',characters.fella,'fella')
        }
    },
    Speed_Demon: {
        name: 'Speed Demon',
        desc: 'Reach maximum speed.',
        difficulty: 0,

        unlock: {
            type: 'Character',
            name: 'Sasha',
            src: 'graphics/characters/sashaPortrait.png',
            data: characters.sasha
        },

        run: () => {
            unlock('characters',characters.sasha,'sasha')
        }
    },
    Cyberpsycho: {
        name: 'Cyberpsycho',
        desc: 'Become a "<i>functioning</i>" cyberpsycho. Reach 100 CCM.',
        difficulty: 0,

        unlock: {
            type: 'Character',
            name: 'Sasha Smasher',
            src: 'graphics/characters/sasha_smasherPortrait.png',
            data: characters.sasha_smasher
        },

        run: () => {
            unlock('characters',characters.sasha_smasher,'sasha_smasher')
        }
    },
    Knuckle_Sandwich: {
        name: 'Knuckle Sandwich',
        desc: 'Kill an enemy with a melee.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Boxing Gloves',
            src: 'graphics/upgrades/boxing_gloves.png',
            data: upgrades[1].boxing_gloves
        },

        run: () => {
            unlock('items',upgrades[1].boxing_gloves,'boxing_gloves')
        }
    },
    Item_Abuse: {
        name: 'Item Abuse',
        desc: 'Reroll a mythic item using The D6.',
        difficulty: 0,

        unlock: {
            type: 'Power Item',
            name: 'The D100',
            src: 'graphics/powerItems/The_D100.png',
            data: powerItems[3].the_d100
        },

        run: () => {
            unlock('powerItems',powerItems[3].the_d100,'the_d100')
        }
    },
    Whoops: {
        name: 'Whoops',
        desc: 'Die to an explosion.',

        unlock: {
            type: 'Character',
            name: 'Peep',
            src: 'graphics/characters/peepPortrait.png',
            data: characters.tutorialist
        },

        run: () => {
            unlock('characters',characters.peep,'peep')
        }
    },
    Optimization: {
        name: 'Optimization at it\'s finest',
        desc: 'Have less than 10FPS.',

        unlock: {
            type: 'Character',
            name: 'The Horse',
            src: 'graphics/characters/the_horsePortrait.png',
            data: characters.the_horse
        },

        run: () => {
            unlock('characters',characters.the_horse,'the_horse')
        }
    },
    Good_Game: {
        name: 'It\'s a good game trust me',
        desc: 'Cause an error.',
        ignoreChallenges: true,
        ignoreGamemode: true,

        unlock: {
            type: 'Character',
            name: 'udev',
            src: 'graphics/characters/udevPortrait.png',
            data: characters.udev
        },

        run: () => {
            unlock('characters',characters.udev,'udev')
        }
    },
    Reroll_Addict: {
        name: 'Reroll Addict',
        desc: 'Reroll the shop 500 times.',

        unlock: {
            type: 'Character',
            name: 'Isaac',
            src: 'graphics/characters/isaacPortrait.png',
            data: characters.isaac
        },

        run: () => {
            unlock('characters',characters.isaac,'isaac')
        }
    },
    The_Feast: {
        name: 'The Feast',
        desc: 'Buy 10 food related items.',

        unlock: {
            type: 'Character',
            name: 'Jake',
            src: 'graphics/characters/jakePortrait.png',
            data: characters.jake
        },

        run: () => {
            unlock('characters',characters.jake,'jake')
        }
    },
    Leave_Them_Alone: {
        name: 'Leave Them Alone',
        desc: 'Hit enemies 10 times with the same projectile.',
    
        unlock: {
            type: 'Character',
            name: 'Crow',
            src: 'graphics/characters/crowPortrait.png',
            data: characters.crow
        },

        run: () => {
            unlock('characters',characters.crow,'crow')
        }
    },
    Found_Me: {
        name: 'You found me',
        desc: 'Talk to Ashton in the credits room.',

        unlock: {
            type: 'Character',
            name: 'Ashton',
            src: 'graphics/characters/ashtonPortrait.png',
            data: characters.ashton
        },

        run: () => {
            unlock('characters',characters.ashton,'ashton')
        }
    },
    Big_Teeth: {
        name: 'Big Teeth',
        desc: 'Beat wave 25 as Ashton.',

        unlock: {
            type: 'Character',
            name: 'Tammy',
            src: 'graphics/characters/tammyPortrait.png',
            data: characters.tammy
        },

        run: () => {
            unlock('characters',characters.tammy,'tammy')
        }
    },
    Unc: {
        name: 'Unc still got it',
        desc: 'Defeat a Plinkel boss as any Plinkel character.',

        unlock: {
            type: 'Character',
            name: 'Lorna',
            src: 'graphics/characters/lornaPortrait.png',
            data: characters.lorna
        },

        run: () => {
            unlock('characters',characters.lorna,'lorna')
        }
    },
    Law_Enforcement: {
        name: 'Law Enforcement',
        desc: 'Beat wave 50 as Lorna.',

        unlock: {
            type: 'Character',
            name: 'Tana',
            src: 'graphics/characters/tanaPortrait.png',
            data: characters.tana
        },

        run: () => {
            unlock('characters',characters.tana,'tana')
        }
    },
    Divorce: {
        name: 'Divorce',
        desc: 'Defeat Tana as Lorna.',

        unlock: {
            type: 'Character',
            name: 'Luke & Mary',
            src: 'graphics/characters/lukePortrait.png',
            data: characters.luke
        },

        run: () => {
            unlock('characters',characters.luke,'luke')
        }
    },
    GSOrigins: {
        name: 'Goober Shooter: Origins',
        desc: 'Talk to Ashton about Goobers.',

        unlock: {
            type: 'Character',
            name: 'Nyan',
            src: 'graphics/characters/nyanPortrait.png',
            data: characters.nyan
        },

        run: () => {
            unlock('characters',characters.nyan,'nyan')
        }
    },
    Knowledgeable: {
        name: 'Knowledgeable',
        desc: 'Complete the tutorial quickly.',
        difficulty: 0,
    },
    Spooky: {
        name: 'Ah! So spooky!',
        desc: 'Beat The Tutorialist while using the Spooky mod and playing as Bread.',

        unlock: {
            type: 'Character',
            name: 'Undead Bread',
            src: 'graphics/characters/undead_breadPortrait.png',
            data: characters.undead_bread
        },

        run: () => {
            unlock('characters',characters.undead_bread,'undead_bread')
        },

        ignoreChallenges: true
    },
    Large: {
        name: 'Large and in charge',
        desc: 'Pick up 1,000 candies. <br><em style="color: grey;">Spooky mod allowed</em>',

        unlock: {
            type: 'Power Item',
            name: 'Candy Bucket',
            src: 'graphics/powerItems/candy_bucket.png',
            data: powerItems[4].candy_bucket
        },

        run: () => {
            unlock('powerItems',powerItems[4].candy_bucket,'candy_bucket')
        },

        ignoreChallenges: true
    },
    The_Egg: {
        name: 'The Egg',
        desc: 'Obtain the egg from the man behind the tree.',
        difficulty: 0,

        unlock: {
            type: 'Character',
            name: 'FRIEND',
            src: 'graphics/characters/friendPortrait.png',
            data: characters.friend
        },

        run: () => {
            unlock('characters',characters.friend,'friend')
        }
    },
    Survivor: {
        name: 'Survivor',
        desc: 'Beat wave 10.',
        difficulty: 0,
    },
    Trooper: {
        name: 'Trooper',
        desc: 'Beat wave 50.',
        difficulty: 0,
    },
    Conqueror: {
        name: 'Conqueror',
        desc: 'Beat wave 100.',
        difficulty: 0,
    },
    Champion: {
        name: 'Champion',
        desc: 'Beat wave 200.',
        difficulty: 0,
    },
    The_End: {
        name: 'The End',
        desc: 'Defeat the Tutorialist.',
        difficulty: 0,

        unlock: {
            type: 'Character',
            name: 'The Tutorialist',
            src: 'graphics/characters/tutorialistPortrait.png',
            data: characters.tutorialist
        },

        run: () => {
            unlock('characters',characters.tutorialist,'tutorialist')
        }
    },
    debread_Perfection: {
        name: 'Bread Perfection',
        desc: 'Beat wave 100 using Bread.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'The Tophat',
            src: 'graphics/upgrades/the_tophat.png',
            data: upgrades[4].the_tophat
        },

        run: () => {
            unlock('items',upgrades[4].the_tophat,'the_tophat')
        }
    },
    undead_bread_Perfection: {
        name: 'Undead Bread Perfection',
        desc: 'Beat wave 100 using Undead Bread.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Spooky Ammo',
            src: 'graphics/upgrades/spooky_ammo.png',
            data: upgrades[3].spooky_ammo
        },

        run: () => {
            unlock('items',upgrades[3].spooky_ammo,'spooky_ammo')
        }
    },
    fella_Perfection: {
        name: 'Fella Perfection',
        desc: 'Beat wave 100 using Fella.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Raccoon Tail',
            src: 'graphics/upgrades/raccoon_tail.png',
            data: upgrades[4].raccoon_tail
        },

        run: () => {
            unlock('items',upgrades[4].raccoon_tail,'raccoon_tail')
        }
    },
    plonk_Perfection: {
        name: 'Plonk Perfection',
        desc: 'Beat wave 100 using Plonk.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Used Needle',
            src: 'graphics/upgrades/used_needle.png',
            data: upgrades[4].used_needle
        },

        run: () => {
            unlock('items',upgrades[4].used_needle,'used_needle')
        }
    },
    ashton_Perfection: {
        name: 'Ashton Perfection',
        desc: 'Beat wave 100 using Ashton.',
        difficulty: 0,
    },
    lorna_Perfection: {
        name: 'Lorna Perfection',
        desc: 'Beat wave 100 using Lorna.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Rock Salt',
            src: 'graphics/upgrades/rock_salt.png',
            data: upgrades[2].rock_salt
        },

        run: () => {
            unlock('items',upgrades[2].rock_salt,'rock_salt')
        }
    },
    tammy_Perfection: {
        name: 'Tammy Perfection',
        desc: 'Beat wave 100 using Tammy.',
        difficulty: 0,
    },
    tana_Perfection: {
        name: 'Tana Perfection',
        desc: 'Beat wave 100 using Tana.',
        difficulty: 0,
    },
    luke_Perfection: {
        name: 'Luke & Mary Perfection',
        desc: 'Beat wave 100 using Luke & Mary.',
        difficulty: 0,
    },
    nyan_Perfection: {
        name: 'Nyan Perfection',
        desc: 'Beat wave 100 using Nyan.',
        difficulty: 0,
    },
    jaden_Perfection: {
        name: 'Jaden Perfection',
        desc: 'Beat wave 100 using Jaden.',
        difficulty: 0,
        unlockable: true,

        unlock: {
            type: 'Item',
            name: 'Dagger',
            src: 'graphics/upgrades/dagger.png',
            data: upgrades[1].dagger
        },

        run: () => {
            unlock('items',upgrades[1].dagger,'dagger')
        }
    },
    peep_Perfection: {
        name: 'Peep Perfection',
        desc: 'Beat wave 100 using Peep.',
        difficulty: 0,
        unlockable: true,

        unlock: {
            type: 'Item',
            name: 'Beret',
            src: 'graphics/upgrades/beret.png',
            data: upgrades[4].beret
        },

        run: () => {
            unlock('items',upgrades[4].beret,'beret')
        }
    },
    slip_Perfection: {
        name: 'Slip Perfection',
        desc: 'Beat wave 100 using Slip.',
        difficulty: 0,
    },
    sasha_Perfection: {
        name: 'Sasha Perfection',
        desc: 'Beat wave 100 using Sasha.',
        difficulty: 0,
    },
    sasha_smasher_Perfection: {
        name: 'Sasha Smasher Perfection',
        desc: 'Beat wave 100 using Sasha Smasher.',
        difficulty: 0,
    },
    the_horse_Perfection: {
        name: 'The Horse Perfection',
        desc: 'Beat wave 100 using The Horse.',
        difficulty: 0,
    },
    isaac_Perfection: {
        name: 'Isaac Perfection',
        desc: 'Beat wave 100 using Isaac.',
        difficulty: 0,

        unlock: {
            type: 'Power Item',
            name: 'The D6',
            src: 'graphics/powerItems/the_d6.png',
            data: powerItems[3].the_d6
        },

        run: () => {
            unlock('powerItems',powerItems[3].the_d6,'the_d6')
        }
    },
    jasp_Perfection: {
        name: 'jasp Perfection',
        desc: 'Beat wave 100 using jasp.',
        difficulty: 0,
    },
    erix_Perfection: {
        name: 'erix Perfection',
        desc: 'Beat wave 100 using erix.',
        difficulty: 0,
    },
    walf_Perfection: {
        name: 'Walf Perfection',
        desc: 'Beat wave 100 using Walf.',
        difficulty: 0,

        unlock: {
            type: 'Power Item',
            name: 'Wisp',
            src: 'graphics/powerItems/wisp.png',
            data: powerItems[4].wisp
        },

        run: () => {
            unlock('powerItems',powerItems[4].wisp,'wisp')
        }
    },
    jake_Perfection: {
        name: 'Jake Perfection',
        desc: 'Beat wave 100 using Jake.',
        difficulty: 0,
    },
    lore_Perfection: {
        name: 'Lore Perfection',
        desc: 'Beat wave 100 using Lore.',
        difficulty: 0,

        unlock: {
            type: 'Power Item',
            name: 'CD',
            src: 'graphics/powerItems/cd.png',
            data: powerItems[2].cd
        },

        run: () => {
            unlock('powerItems',powerItems[2].cd,'cd')
        }
    },
    crow_Perfection: {
        name: 'Crow Perfection',
        desc: 'Beat wave 100 using Crow.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Black Feather',
            src: 'graphics/upgrades/black_feather.png',
            data: upgrades[4].black_feather
        },

        run: () => {
            unlock('items',upgrades[4].black_feather,'black_feather')
        }
    },
    bean_Perfection: {
        name: 'Bean Perfection',
        desc: 'Beat wave 100 using Bean.',
        difficulty: 0,
    },
    phoenix_Perfection: {
        name: 'Phoenix Perfection',
        desc: 'Beat wave 100 using Phoenix.',
        difficulty: 0,
    },
    allx_Perfection: {
        name: 'Quantum Perfection',
        desc: 'Beat wave 100 using Quantum.',
        difficulty: 0,

        unlock: {
            type: 'Power Item',
            name: 'Tesla Coil',
            src: 'graphics/powerItems/tesla_coil.png',
            data: powerItems[4].tesla_coil
        },

        run: () => {
            unlock('powerItems',powerItems[4].tesla_coil,'tesla_coil')
        }
    },
    dottr_Perfection: {
        name: 'Dottr Perfection',
        desc: 'Beat wave 100 using Dottr.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Soap',
            src: 'graphics/upgrades/soap.png',
            data: upgrades[4].soap
        },

        run: () => {
            unlock('items',upgrades[4].soap,'soap')
        }
    },
    skunk_Perfection: {
        name: 'Skunk Perfection',
        desc: 'Beat wave 100 using Skunk.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Pepto Bismol',
            src: 'graphics/upgrades/pepto_bismol.png',
            data: upgrades[1].pepto_bismol
        },

        run: () => {
            unlock('items',upgrades[1].pepto_bismol,'pepto_bismol')
        }
    },
    udev_Perfection: {
        name: 'udev Perfection',
        desc: 'Beat wave 100 using udev.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Old Laptop',
            src: 'graphics/upgrades/old_laptop.png',
            data: upgrades[4].old_laptop
        },

        run: () => {
            unlock('items',upgrades[4].old_laptop,'old_laptop')
        }
    },
    snorp_Perfection: {
        name: 'Douglas Perfection',
        desc: 'Beat wave 100 using Douglas.',
        difficulty: 0,
    },
    wasp_Perfection: {
        name: 'Wasp Perfection',
        desc: 'Beat wave 100 using Wasp.',
        difficulty: 0,
    },
    chip_Perfection: {
        name: 'Chip Perfection',
        desc: 'Beat wave 100 using Chip.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Drool',
            src: 'graphics/upgrades/drool.png',
            data: upgrades[4].drool
        },

        run: () => {
            unlock('items',upgrades[4].drool,'drool')
        }
    },
    hana_Perfection: {
        name: 'Hana Perfection',
        desc: 'Beat wave 100 using Hana.',
        difficulty: 0,

        unlock: {
            type: 'Item',
            name: 'Lotus',
            src: 'graphics/upgrades/lotus.png',
            data: upgrades[2].lotus
        },

        run: () => {
            unlock('items',upgrades[2].lotus,'lotus')
        }
    },
    skywalkr_Perfection: {
        name: 'Skywalkr Perfection',
        desc: 'Beat wave 100 using Skywalkr.',
        difficulty: 0,
    },
    friend_Perfection: {
        name: 'FRIEND Perfection',
        desc: 'Beat wave 100 using FRIEND.',
        difficulty: 0,
    },
    tutorialist_Perfection: {
        name: 'Tutorialist Perfection',
        desc: 'Beat wave 100 using The Tutorialist.',
        difficulty: 0,
    },
    ych_Perfection: {
        name: 'YCH Perfection',
        desc: 'Beat wave 100 using YCH.',
        difficulty: 0,
    },
    Character_Perfectionist: {
        name: 'Character Perfectionist',
        desc: 'Defeat The Tutorialist on every character.',
        difficulty: 0,
    }
}

function getAchievement(key, run) {
    const achievement = achievements[key]
    if(!saveData.achievements.includes(key) && Object.keys(achievements).includes(key) && (![1,2,3].includes(saveData.gameSettings.gamemode) || achievement.ignoreGamemode) && (saveData.selectedChallenges.length === 0 || achievement.ignoreChallenges)) {
        saveData.achievements.push(key)
        run?.()

        createAchNoti(achievement, key)

        if(achievement.run) achievement.run()
        save()
    } else if(saveData.settings.debug) {
        console.log(`Tried to get ${key}, but has failed :(`)
    }
}

function getAllAchievements() {
    for(key in achievements) {
        getAchievement(key)
    }
}

function unlock(type, data, key) {
    if(!saveData.stats.unlocked[type].includes(key)) {
        saveData.stats.unlocked[type].push(key)

        const typeNames = {
            items: 'Item',
            powerItems: 'Power Item',
            characters: 'Character'
        }

        let src
        if(type === 'characters') {src = `graphics/characters/${key}Portrait.png`}
        if(type === 'items') {src = `graphics/upgrades/${key}.png`}
        if(type === 'powerItems') {src = `graphics/powerItems/${key}.png`}

        mainMenuEventQueue.push(() => {
            createNotification(
                `${typeNames[type]} unlocked!`,
                `${type === 'characters' ? `You can now play as <strong>${data.name}</strong>`:`${data.name} can now appear in the shop.`}`,
                src
            )
        })
    }
}

//Ripped from Goober Shooter 1
function createAchNoti(ach, key) {
    const noti = document.createElement('div')
    noti.classList.add('achNoti')

    noti.classList.add('achNotiAnim')
    setTimeout(() => {
        noti.classList.remove('achNotiAnim')
    }, 500);

    const notiSection1 = document.createElement('span')
    notiSection1.style.transition = 'opacity ease-in-out 500ms'
    notiSection1.innerText = 'Achievement Unlocked!'
    notiSection1.style.fontWeight = '700'
    noti.append(notiSection1)

    const notiImg = document.createElement('img')
    notiImg.style.display = 'none'
    notiImg.style.opacity = 0
    notiImg.style.transition = 'opacity ease-in-out 250ms'
    notiImg.src = `graphics/achievements/${key}.png`
    noti.append(notiImg)

    const notiSection2 = document.createElement('div')
    notiSection2.classList.add('achNotiText')
    notiSection2.style.display = 'none'
    notiSection2.style.opacity = 0
    notiSection2.style.transition = 'opacity ease-in-out 250ms'
    notiSection2.innerHTML = `
    <span>${ach.name}</span><br>
    <span>${ach.desc}</span>
    `
    noti.append(notiSection2)

    doge('achNotiContainer').append(noti)

    noti.style.transition = 'width cubic-bezier(.5,-0.5,.25,1) 500ms, height cubic-bezier(.5,-0.5,.25,1) 500ms, opacity ease-in-out 1s, border-radius cubic-bezier(.5,-0.5,.25,1) 500ms'
    setTimeout(() => {
        if(noti) {
            noti.style.width = '350px'
            noti.style.height = '50px'
            noti.style.borderRadius = '0px'
            notiSection1.style.opacity = 0
            setTimeout(() => {
                if(noti) {
                    notiSection1.style.display = 'none'
                    notiImg.style.display = 'unset'
                    notiSection2.style.display = 'unset'
                    requestAnimationFrame(() => {
                        notiImg.style.opacity = 1
                        notiSection2.style.opacity = 1
                    })
        
                    setTimeout(() => {
                        if(noti) {
                            noti.style.opacity = 0
                            setTimeout(() => {
                                noti.remove()
                            }, 1000);
                        }
                    }, 3000);
                }
            }, 250);
        }
    }, 1500);

    noti.onclick = () => {
        noti.remove()
    }
}

//Music stuff

const tracks = {
    menu: new Audio(`audio/music/menu.mp3`),
    gameClean: new Audio(`audio/music/gameClean.mp3`),
    gameCleanPaused: new Audio(`audio/music/gameCleanPaused.mp3`),
    gameCombat: new Audio(`audio/music/gameCombat.mp3`),
    gameCombatPaused: new Audio(`audio/music/gameCombatPaused.mp3`),
    gameBoss: new Audio(`audio/music/gameBoss.mp3`),
    gameBossPaused: new Audio(`audio/music/gameBossPaused.mp3`),

    sandbox: new Audio(`audio/music/sandbox.mp3`),
    sandboxPaused: new Audio(`audio/music/sandboxPaused.mp3`),

    tutorialist: new Audio(`audio/music/tutorialist.mp3`),
    tutorialistPaused: new Audio(`audio/music/tutorialistPaused.mp3`),
    tutorialistDeath: new Audio(`audio/music/tutorialistDeath.mp3`),

    gameover: new Audio(`audio/music/gameover.mp3`),

    unknown: new Audio(`audio/music/unknown.mp3`),
    poopshit: new Audio(`audio/music/poopshitBeat.mp3`),
    charlie: new Audio(`audio/music/charlie.mp3`),
    bigmouth: new Audio(`audio/music/bigmouth.mp3`),
}

const totalTracks = Object.keys(tracks).length
let loadedTracks = 0
let currentTrack = ''

for(const key in tracks) {
    const track = tracks[key]
    track.loop = true
    track.play()
    track.preservesPitch = false
    track.volume = 0
    track.onloadeddata = () => {
        loadedTracks++
        console.log(`${loadedTracks}/${totalTracks} Tracks loaded!`)

        if(loadedTracks === totalTracks) {
            startScreenTimeouts.push(setTimeout(() => {
                startTitle()
            }, 500));
        }
    }

    track.onerror = () => {
        loadedTracks++
        
        if(loadedTracks === totalTracks) {
            startScreenTimeouts.push(setTimeout(() => {
                startTitle()
            }, 500));
        }
        throw Error(`Track ${key} failed to load! Proceeding anyways...`)
    }
}

//Track specific stuff
tracks.tutorialistDeath.loop = false

function changeTrack(trackKey, carryTime) {
    if(trackKey === currentTrack) return

    if(carryTime) {
        const oldTrack = tracks[currentTrack]
        const newTrack = tracks[trackKey]

        newTrack.currentTime = oldTrack.currentTime

        //Crossfade
        const steps = 20
        const duration = 500
        for(let i = 0; i <= steps; i++) {
            setTimeout(() => {
                newTrack.volume = (i / steps) * saveData.settings.musicVolume
                oldTrack.volume = (1 - (i / steps)) * saveData.settings.musicVolume


                if(i === steps) {
                    newTrack.volume = saveData.settings.musicVolume
                    oldTrack.volume = 0
                }
            }, (duration / steps) * i);
        }
    } else {
        tracks[trackKey].play()
        tracks[trackKey].currentTime = 0

        if(currentTrack) {
            tracks[currentTrack].volume = 0
        }
        tracks[trackKey].volume = saveData.settings.musicVolume

    }

    currentTrack = trackKey
}

function updateTrack(fade = true) {
    //PAUED MUSIC
    let gamePauseString = ''
    if(e.gamePaused) {
        gamePauseString = 'Paused'
    }

    if(!e.gameActive && !player.inPortal) {
        changeTrack('menu')
        return
    }

    let tutorialist = false
    let tutorialistDeath = false
    elems.enemies.forEach(enemy => {
        if(enemy.data.data.name === 'THE TUTORIALIST') {
            tutorialist = true
        }

        if(enemy.data.data.name === 'Tutorialist Death') {
            tutorialistDeath = true
            player.lastTutorialistDeathTick = e.gameUpdates
        }
    })
    
    if(tutorialistDeath || e.gameUpdates - player.lastTutorialistDeathTick < 150) {
        changeTrack(`tutorialistDeath`,false)
        return
    } else if(tutorialist) {
        changeTrack(`tutorialist${gamePauseString}`,false)
        return
    }


    //SANDBOX AND TUTORIAL
    if(player.inMusicRoom && !player.shitTurnedOff) {
        changeTrack([`poopshit`,`charlie`,`bigmouth`][player.shitmusic],false)
    } else if(player.inEggRoom) {
        changeTrack(`unknown`,false)
    } else if([2,3,4].includes(saveData.gameSettings.gamemode)) {
        changeTrack(`sandbox${gamePauseString}`, fade)
    } else {
        if(player.alive) {
            if(player.fightingBoss) {
                changeTrack(`gameBoss${gamePauseString}`, fade)
            } else if(elems.enemies.length > 0) {
                changeTrack(`gameCombat${gamePauseString}`, fade)
            }
    
            if(elems.enemies.length === 0 && e.gameUpdates - player.lastKillDate > 25) {
                changeTrack(`gameClean${gamePauseString}`, fade)
            }
        } else if(currentTrack !== 'gameClean') {
            changeTrack(`gameover`, fade)
        }
    }

}

function createNotification(title, desc, img, timeout = 5000, onclick) {
    const div = document.createElement('div')
    div.classList.add('notification')
    div.innerHTML = `
        <img src="graphics/placeholder.png">
        <div>
            <span style="font-weight: 700;">${title}</span><br>
            <span>${desc}</span>
        </div>
    `

    if(img) {
        div.querySelector('img').src = img
    } else {
        div.querySelector('img').remove()
    }

    doge('notificationContainer').append(div)

    div.timeout = setTimeout(() => {
        div.style.opacity = '0'
        div.style.pointerEvents = 'none'
        setTimeout(() => {
            div.remove()
        }, 1000);
    }, timeout);

    div.onclick = () => {
        div.remove()
        clearTimeout(div.timeout)

        onclick?.()
    }
}

window.onerror = ev => {
    createNotification(
        'Whoops!',
        'An unexpected error occured. Click this notification to copy error to clipboard...', 
        undefined, 
        20000, 
        () => {
            navigator.clipboard.writeText(ev)
            createNotification('Error copied to clipboard!',ev,undefined,2500)
        }
    )

    getAchievement('Good_Game')
}

function updatePageIcon() {
    doge('pageIcon').href = `graphics/characters/${saveData.selectedCharacter}Portrait.png`
} updatePageIcon()