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
        autoReload: true,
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

//Check for missing mods
for(challenge of saveData.selectedChallenges) {
    if(!Object.keys(challenges).includes(challenge)) {
        saveData.selectedChallenges = []
    }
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

//Yeah dont use this use createParticle instead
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

//Why is this here? idk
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

    nothing: new Audio(`audio/music/nothing.mp3`)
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
    //PAUSED MUSIC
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
    
    let muteMusic = false
    let bossActive = false
    elems.enemies.forEach(enemy => {
        if(enemy.data.data.name === 'THE TUTORIALIST' && enemy.data.active) {
            tutorialist = true
        }

        if(enemy.data.data.name === 'Tutorialist Death' && enemy.data.active) {
            tutorialistDeath = true
            player.lastTutorialistDeathTick = e.gameUpdates
        }

        if(enemy.data.data.boss && enemy.data.active) {
            bossActive = true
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
        return
    } else if(player.inEggRoom) {
        changeTrack(`unknown`,false)
        return
    } else if([2,3,4].includes(saveData.gameSettings.gamemode)) {
        changeTrack(`sandbox${gamePauseString}`, fade)
        return
    } else {
        if(player.alive) {
            if(bossActive) {
                changeTrack(`gameBoss${gamePauseString}`, fade)
                return
            } else if(elems.enemies.length > 0) {
                changeTrack(`gameCombat${gamePauseString}`, fade)
                return
            }
    
            if(elems.enemies.length === 0 && e.gameUpdates - player.lastKillDate > 25) {
                changeTrack(`gameClean${gamePauseString}`, fade)
                return
            }
        } else if(currentTrack !== 'gameClean') {
            changeTrack(`gameover`, fade)
            return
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

if(window.innerWidth < 500) {
    window.open('/incompatible','_self')
}