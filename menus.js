const startSequence = [
    {
        text: [
            'A game by',
            'Fella'
        ],
        images: [
            'graphics/characters/fellaPortrait.png',
        ]
    },
    {
        text: [
            'With music by',
            'B-Money'
        ],
    },
    {
        text: [
            'and extra art by',
            'Plinkel'
        ],
        images: [
            'graphics/characters/ashtonPortrait.png',
        ]
    },
]

const funFacts = [
    'You can hold shift and click in the opening cutscene to go into the sandbox!',
    'Holding SHIFT when clicking the play button skips the character select menu!',
    'Goober Shooter 2 was used as a submission for a game development competition!',
    'Some character and weapon textures were made by Plinkel!',
    'You can parry your own projectiles!',
    'Goober Shooter 2 was originally going to be like TBOI, where you have to clear floors to progress.',
    'Many items are pulled straight out of the original Goober Shooter!',
    'Originally, the player could\'ve had \'shield\' on top of their health, but it caused too many issues so it was scrapped.',
    'You can press H in the sandbox to toggle the sandbox menu!',
    'You can hold ` in game to quickly restart!',
    'Press ctrl++ or ctrl+- to change the game scale!'
]

const startScreenTimeouts = []
function startTitle() {
    tracks.menu.play()
    for(let i = 0; i < startSequence.length + 1; i++) {
        if(i < startSequence.length) {
            let data = startSequence[i]
            startScreenTimeouts.push(setTimeout(() => {
                for(let x = 0; x < data.text.length; x++) {
                    const textElem = doge('gameStartScreen').querySelectorAll('.gameStartScreenText')[x]
    
                    textElem.style.opacity = '1'
                    textElem.innerText = data.text[x]
                    applyFlowText(textElem, 0.75)
    
                    startScreenTimeouts.push(setTimeout(() => {
                        textElem.querySelectorAll('div').forEach(char => {
                            char.style.animation += `, scaleOut 0.50s ease-in-out 0ms 1 forwards`
                        })
                        doge('gameStartScreen').querySelectorAll('img').forEach(img => {
                            img.style.opacity = '0'
                        })
                    }, 3500))
                }
                if(data.images) {
                    doge('gameStartScreen').querySelectorAll('img').forEach(img => {
                        addStyles(img, {
                            opacity: '0',
                            height: '0',
                            display: 'none'
                        })
                    })
    
                    for(let x = 0; x < data.images.length; x++) {
                        const imgElem = doge('gameStartScreen').querySelectorAll('img')[x]
                        addStyles(imgElem, {
                            opacity: '1',
                            height: '72px',
                            display: 'unset'
                        })
                        imgElem.src = data.images[x]
                    }
                } else {
                    doge('gameStartScreen').querySelectorAll('img').forEach(img => {
                        addStyles(img, {
                            opacity: '0',
                            height: '0',
                        })
                    })
                }
            }, 4000 * i))
        } else {
            startScreenTimeouts.push(setTimeout(() => {
                doge('gameStartScreen').style.opacity = 0
                doge('gameStartScreen').style.pointerEvents = 'none'
                startMainMenu(false)
            }, 4000 * i))
        }
    }
}

function startMainMenu(removeStartScreen = true) {
    for(key of saveData.achievements) {
        achievements[key].run?.()
    }

    if(!saveData.firstLogin) {
        if(removeStartScreen) {
            doge('gameStartScreen').remove()
            tracks.menu.currentTime = 10.75
        }
        openMenu('main')
    
    
        //Auto start game
        if(e.keysDown.includes('shift')) {
            saveData.gameSettings.gamemode = 2
            openMenu('game')
            startGame()
        } 
    }

    for(let i = 0; i < startScreenTimeouts.length; i++) {
        clearTimeout(startScreenTimeouts[i])
    }
    
    if(!navigator.userAgent.includes('Firefox')) {
        openPrompt('Browser warning','Goober Shooter 2 is built using a Firefox based browser. Playing on other, non-Firefox browsers may cause issues.', [{text: 'I understand',onclick: closePrompt},{text: 'Download Firefox',onclick: () => {window.open('https://www.firefox.com/','_blank')}}])
    }

    for(const key of characterArray) {
        if(characterCredits[key] === undefined) {
            createNotification('Whoops...',`Character credit for ${key} isn't defined!`)
        }

        if(achievements[`${key}_Perfection`] === undefined) {
            createNotification('Whoops...',`Perfection achievement for ${key} isn't defined!`)
        }
    }

    if(!CSS.supports('backdrop-filter','blur(0px)')) {
        saveData.settings.disableBackdropFilters = true
        updateSettings()
    }
}

doge('gameStartScreen').onclick = startMainMenu

function createMenuCharacter() {
    const character = document.createElement('div')
    character.classList.add('menuCharacter')

    character.innerHTML = `
        <div class="characterTextureContainer">
            <img src="graphics/characters/${characterArray[DeBread.randomNum(0,characterArray.length-1)]}.png" id="playerTexture">
        </div>
    `
    
    character.pos = [DeBread.randomNum(0,window.innerWidth - 72),DeBread.randomNum(-72, -72 - window.innerHeight)]
    character.grav = 0
    character.lastMove = 0
    character.vel = [0,0]

    addStyles(character, {
        position: 'absolute',
        left: character.pos[0]+'px',
        top: character.pos[1]+'px',
        width: '72px',
        height: '72px',
        pointerEvents: 'none',
        transition: 'left linear 30ms, top linear 30ms',
    })

    if(DeBread.randomNum(1,500) === 1) {
        character.style.scale = '1 -1'
    }

    character.update = () => {
        character.grav++
        character.pos[1] += Math.min(character.grav, 30)

        character.pos[0] += character.vel[0]
        character.pos[1] += character.vel[1]

        character.vel[0] /= 1.1
        character.vel[1] /= 1.1

        if(DeBread.round(character.vel[0]) > 0.5) {
            character.querySelector('.characterTextureContainer').querySelector('img').style.translate = '-380px 0px'
        } else if(DeBread.round(character.vel[0] < -0.5)) {
            character.querySelector('.characterTextureContainer').querySelector('img').style.translate = '-228px 0px'
        } else {
            character.querySelector('.characterTextureContainer').querySelector('img').style.translate = '-304px 0px'
        }

        
        addStyles(character, {
            left: character.pos[0]+'px',
            top: character.pos[1]+'px'
        })

        if(character.pos[1] + character.grav > window.innerHeight - 72) {
            character.pos[1] = window.innerHeight - 72
            character.grav = 0
        }

        if(performance.now() - character.lastMove > DeBread.randomNum(1000,7500)) {
            character.move()
            character.lastMove = performance.now()
        }

        if(character.pos[0] <= -72 || character.pos[0] > window.innerWidth) {
            character.remove()
            createMenuCharacter()
        }
    }

    character.move = () => {
        if(DeBread.randomNum(0,1) === 0) {
            const randomSpeed = DeBread.randomNum(-5,5,5)
            const interval = setInterval(() => {
                character.vel[0] = randomSpeed
            }, 20)
    
            // if(randomSpeed > 0) {
            //     character.querySelector('.characterTextureContainer').querySelector('img').style.translate = '-190px 0px'
            // } else {
            //     character.querySelector('.characterTextureContainer').querySelector('img').style.translate = '-114px 0px'
            // }
            
            setTimeout(() => {
                clearInterval(interval)
            }, 1000);
        } else if(character.grav === 0) {
            character.grav = -10
            character.vel[0] = DeBread.randomNum(-10,10)
        }
    }

    doge('menu-main').append(character)
}

setInterval(() => {
    doge('menu-main').querySelectorAll('.menuCharacter').forEach(character => {character.update()})
}, 30)

function tryPlay() {
    if(!saveData.tutorialBeat) {
        openPrompt(
            'Watch out!',
            'Looks like you haven\'t played the tutorial yet, would you like to play it?',
            [
                {
                    text: 'Yea please', 
                    onclick: () => {
                        saveData.gameSettings.gamemode = 3
                        openMenu('game')
                        startGame()
                        closePrompt()
                    }
                },
                {
                    text: 'Nah i know what im doing',
                    onclick: () => {
                        saveData.tutorialBeat = true
                        openMenu('characterSelect') 
                        closePrompt()
                    }
                }
            ]
        )
    } else {
        openMenu('characterSelect') 
        closePrompt()
    }
}

function topper(buttons) {
    if(buttons === undefined) {
        addStyles(doge('topper'), {
            pointerEvents: 'none',
        })
        doge('topperButton0').style.translate = '-202px'
        doge('topperButton1').style.translate = '202px'
        return
    } else {
        addStyles(doge('topper'), {
            pointerEvents: 'unset',
        })
    }

    if(buttons[0]) {
        doge('topperButton0').style.translate = '-2px'
        doge('topperButton0').querySelector('span').innerText = buttons[0].text
        doge('topperButton0').onclick = buttons[0].onclick
    } else [
        doge('topperButton0').style.translate = '-202px'
    ]

    if(buttons[1]) {
        doge('topperButton1').style.translate = '2px'
        doge('topperButton1').querySelector('span').innerText = buttons[1].text
        doge('topperButton1').onclick = buttons[1].onclick
    } else {
        doge('topperButton1').style.translate = '202px'
    }
}

let mainMenuEventQueue = []
let currentMenu = 'main'
function openMenu(menu) {
    doge(`menu-${currentMenu}`).style.display = 'none'
    doge(`menu-${menu}`).style.display = 'flex'

    const submenuTitle = doge(`menu-${menu}`).querySelector('.submenuTitle')
    if(submenuTitle) {
        if(submenuTitle.text) {
            submenuTitle.innerText = submenuTitle.text
        }
        submenuTitle.text = submenuTitle.innerText
        applyFlowText(submenuTitle)
    }
    
    currentMenu = menu
    
    if(menu === 'main') {
        document.title = 'Goober Shooter 2 - Main Menu'
        e.gameActive = false
        doge('menuTitle1').innerText = 'Goober'
        doge('menuTitle2').innerText = 'Shooter'

        changeTrack('menu')
        
        if(DeBread.randomNum(1,500) === 1) {
            doge('menuTitle1').innerText = 'Googer'
        }

        if(saveData.gameSettings.gamemode >= 3) {
            saveData.gameSettings.gamemode = 0
        }

        doge('menuFF').innerText = funFacts[DeBread.randomNum(0,funFacts.length-1)]
        
        player = createPlayer()

        applyFlowText(doge('menuTitle1'), 0.75)
        applyFlowText(doge('menuTitle2'), 0.75)
        if(DeBread.randomNum(1,100) === 1) {
            const tumbleweed = document.createElement('img')
            tumbleweed.pos = [-128, window.innerHeight - 128]
            tumbleweed.grav = 0
            tumbleweed.rot = 0
            tumbleweed.src = 'graphics/tumbleweed.png'
            addStyles(tumbleweed, {
                width: '128px',
                height: '128px',
                position: 'absolute',
                left: tumbleweed.pos+'px',
                bottom: '0'
            })

            doge('menu-main').append(tumbleweed)

            tumbleweed.interval = setInterval(() => {
                tumbleweed.pos[0] += 5
                tumbleweed.rot += 3

                tumbleweed.pos[1] += tumbleweed.grav

                tumbleweed.grav++

                if(tumbleweed.pos[1] > window.innerHeight - 128) {
                    tumbleweed.grav = -10
                    tumbleweed.pos[1] = window.innerHeight - 128
                }

                tumbleweed.style.left = tumbleweed.pos[0]+'px'
                tumbleweed.style.top = tumbleweed.pos[1]+'px'
                tumbleweed.style.rotate = tumbleweed.rot+'deg'

                if(tumbleweed.pos[0] > window.innerWidth) {
                    tumbleweed.remove()
                }
            }, 20)

        } else {
            for(let i = 0; i < 4; i++) {createMenuCharacter()}
        }

        for(let i = 0; i < mainMenuEventQueue.length; i++) {
            const queuedFunction = mainMenuEventQueue[i]
            setTimeout(() => {
                queuedFunction()
            }, 250 * (i+1));
        }

        mainMenuEventQueue = []

        topper()
    } else {
        doge('menu-main').querySelectorAll('.menuCharacter').forEach(char => {char.remove()})
    }

    if(menu === 'gameSettings') {
        document.title = 'Goober Shooter 2 - Game Settings'
        renderChallenges()
        openGameSettingsMenu(0)
        selectGamemode(saveData.gameSettings.gamemode)

        topper([
            {
                text: 'Character select',
                onclick: () => {openMenu('characterSelect')}
            },
        ])
    }

    if(menu === 'characterSelect') {
        document.title = 'Goober Shooter 2 - Character Select'
        renderCharacterSelect()
        topper([
            {
                text: 'Main menu',
                onclick: () => {openMenu('main')}
            },
            {
                text: 'Game settings',
                onclick: () => {openMenu('gameSettings')}
            }
        ])

        if(e.keysDown.includes('shift')) {
            openMenu('gameSettings')
        }
    }

    if(menu === 'game') {
        topper()
    }

    if(menu === 'collection') {
        document.title = 'Goober Shooter 2 - Collection'
        renderCollectionPage('items')
        topper([
            {
                text: 'Main menu',
                onclick: () => {openMenu('main')}
            },
        ])
    }
}

function renderCharacterSelect(page = 1) {
    const pageSize = Number(doge('characterSelectContainer').getAttribute('pageSize'))

    doge('characterSelectContainer').innerHTML = ''
    let index = 1
    for(const key in characters) {
        let characterUnlocked = true
        if(characters[key].unlockable) {
            if(!saveData.stats.unlocked.characters.includes(key)) {
                characterUnlocked = false
            }
        }

        const character = characters[key]
        const box = document.createElement('div')
        box.classList.add('characterSelectCharacterBox')
        box.innerHTML = `
            <img src="graphics/characters/${key}Portrait.png">
        `

        box.character = key
        box.id = key + 'Button'

        if(box.character === saveData.selectedCharacter) {
            box.style.outline = '2px solid white'
        }

        box.onmouseenter = () => {
            updateCharacterSelectStats(character, box)
        }

        box.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        box.onclick = () => {
            saveData.selectedCharacter = box.character
            saveData.selectedSkin = -1

            doge('characterSelectContainer').querySelectorAll('.characterSelectCharacterBox').forEach(button => {
                button.style.outline = ''
            })

            box.style.outline = '2px solid white'

            updateSelectedCharacter()
            updatePageIcon()
        }

        if(characterUnlocked || saveData.settings.devMode) {
            if(index > pageSize * (page-1) && index <= pageSize * page) {
                if(saveData.settings.devMode && !characterUnlocked) {
                    box.style.opacity = '0.25'
                }
                doge('characterSelectContainer').append(box)
            }
            index++
        }

        if(saveData.stats.charactersBeaten.includes(key)) {
            const star = document.createElement('span')
            star.innerText = '★'
            addStyles(star, {
                position: 'absolute',
                top: '0px',
                left: '0px',
                lineHeight: '1'
            })

            box.append(star)
        }
    }

    let charactersUnlocked = 0
    for(const key in characters) {
        charactersUnlocked++
        if(characters[key].unlockable) {
            if(!saveData.stats.unlocked.characters.includes(key) && !saveData.settings.devMode) {
                charactersUnlocked--
            }
        }
    }
    doge('characterSelectPageNum').innerText = `Page ${page}/${Math.ceil(charactersUnlocked / pageSize)}`

    doge('characterSelectContainer').setAttribute('page',page ?? 1)

    updateSelectedCharacter()

    doge('characterSelectUnlocked').innerText = `${DeBread.round(charactersUnlocked / Object.keys(characters).length * 100,1)}% Unlocked `
}

function openCharacterSkins() {
    const character = characters[saveData.selectedCharacter]
    const promptBody = document.createElement('div')
    addStyles(promptBody, {
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '5px',
    })

    const skinArray = [...[{name: 'Default',src:saveData.selectedCharacter,taunts:character.taunts}], ...character.skins]
    for(const key in skinArray) {
        const skin = skinArray[key]
        const button = document.createElement('div')
        button.classList.add('characterSelectSkin')
        button.innerHTML = `<img src="graphics/characters/${skin.src}Portrait.png" style="width: 54px; height: 54px">`

        addStyles(button, {
            width: '75px',
            height: '75px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        })

        button.onclick = () => {
            closePrompt()
            saveData.selectedSkin = key-1
            updateSelectedCharacter()
        }

        button.onmouseenter = () => {
            const buttonRect = button.getBoundingClientRect()
            tooltip([buttonRect.left + button.offsetWidth / 2, buttonRect.top + button.offsetHeight + 12], skin.name, [{text: 'SKIN', col: '#973a3a'}], skin.desc ?? '')
        }

        button.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        promptBody.append(button)
    }

    openPrompt(`${character.name}'s skins`, promptBody,[{text:'Close',onclick:closePrompt}],[300,300])
}

function updateSelectedCharacter() {
    const character = characters[saveData.selectedCharacter]
    doge('selectedCharacterName').innerText = `${character.name} ${saveData.stats.charactersBeaten.includes(saveData.selectedCharacter) ? '★': ''}`
    doge('selectedCharacterDesc').innerHTML = character.desc ?? ''

    if(saveData.selectedSkin === -1) {
        doge('selectedCharacterImgSmall').src = `graphics/characters/${saveData.selectedCharacter}Portrait.png`
        doge('selectedCharacterImg').src = `graphics/characters/${saveData.selectedCharacter}PortraitLarge.png`
    } else {
        if(character.skins[saveData.selectedSkin].useName) {
            doge('selectedCharacterName').innerText = `${character.skins[saveData.selectedSkin].name} ${saveData.stats.charactersBeaten.includes(saveData.selectedCharacter) ? '★': ''}`
        }

        doge('selectedCharacterImgSmall').src = `graphics/characters/${characters[saveData.selectedCharacter].skins[saveData.selectedSkin].src}Portrait.png`

        if(characters[saveData.selectedCharacter].skins[saveData.selectedSkin].usePortrait) {
            doge('selectedCharacterImg').src = `graphics/characters/${characters[saveData.selectedCharacter].skins[saveData.selectedSkin].src}PortraitLarge.png`
        } else {
            doge('selectedCharacterImg').src = `graphics/characters/${saveData.selectedCharacter}PortraitLarge.png`
        }
    }
    doge('selectedCharacterTags').innerHTML = ''

    let tags
    if(character.skins && saveData.selectedSkin > -1) {
        tags = character.skins[saveData.selectedSkin].tags ?? character.tagList
    } else {
        tags = character.tagList
    }
    for(const key in tags) {
        const tag = document.createElement('div')
        tag.classList.add('selectedCharacterTag')
        tag.innerHTML = tags[key].text
        tag.style.background = tags[key].col
        tag.style.color = tags[key].textCol ?? 'white'

        doge('selectedCharacterTags').append(tag)
    }

    if(character.skins) {
        doge('characterSelectSkinsButton').style.display = 'unset'
    } else {
        doge('characterSelectSkinsButton').style.display = 'none'
    }

    save()
}

function getRandomCharacter() {
    let characterPicked = false
    while(!characterPicked) {
        const randomCharacter = Object.keys(characters)[DeBread.randomNum(0,Object.keys(characters).length-1)]

        let characterUnlocked = false
        if(characters[randomCharacter].unlockable) {
            if(saveData.stats.unlocked.characters.includes(randomCharacter)) {
                characterUnlocked = true
            }
        } else {
            characterUnlocked = true
        }

        if(characterUnlocked) {
            return randomCharacter
        }
    }
}

let currentCosmeticLayer = 0
function updateCharacterCustomization() {
    doge('ccCosmetics').innerHTML = ''
    doge('ccSkins').innerHTML = ''

    const playerCosmetics = [{
        name: 'None',
        desc: 'boorrringg',
        src: 'none'
    }]

    for(const cosmetic in cosmetics) {
        playerCosmetics.push(cosmetics[cosmetic])
    }

    for(const cosmetic in playerCosmetics) {
        const button = document.createElement('div')
        button.classList.add('ccCosmetic')
        button.id = 'ccCosmetic'+playerCosmetics[cosmetic].src
        button.innerHTML = `
            <img src="graphics/cosmetics/${playerCosmetics[cosmetic].src}Icon.png">
        `

        button.onmouseenter = () => {
            const buttonRect = button.getBoundingClientRect()
            tooltip([buttonRect.left + button.offsetWidth / 2, buttonRect.top + button.offsetHeight + 12], playerCosmetics[cosmetic].name, [{text: 'COSMETIC', col: '#5b5bbd'}], playerCosmetics[cosmetic].desc)
        }

        button.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        button.onclick = () => {
            saveData.cosmetics[currentCosmeticLayer].id = playerCosmetics[cosmetic].src

            if(playerCosmetics[cosmetic].src === 'none') {
                doge(`ccCosmetic${currentCosmeticLayer}Outline`).querySelector('img').style.opacity = '0'
                doge(`ccCosmetic${currentCosmeticLayer}`).querySelector('img').style.opacity = '0'
            } else {
                doge(`ccCosmetic${currentCosmeticLayer}Outline`).querySelector('img').style.opacity = '1'
                doge(`ccCosmetic${currentCosmeticLayer}`).querySelector('img').style.opacity = '1'
            }

            doge(`ccCosmetic${currentCosmeticLayer}Outline`).querySelector('img').src = `graphics/cosmetics/${playerCosmetics[cosmetic].src}Outline.png`
            doge(`ccCosmetic${currentCosmeticLayer}`).querySelector('img').src = `graphics/cosmetics/${playerCosmetics[cosmetic].src}.png`

            doge('ccCosmetics').querySelectorAll('div').forEach(button => {
                button.style.backgroundColor = 'transparent'    
                button.style.outline = '1px solid grey'
            })
            doge('ccCosmetic'+saveData.cosmetics[currentCosmeticLayer].id).style.backgroundColor = 'rgb(255,255,255,0.1)'
            doge('ccCosmetic'+saveData.cosmetics[currentCosmeticLayer].id).style.outline = '2px solid white'
        }

        doge('ccCosmetics').append(button)
    }

    const playerSkins = [{
        name: 'Default',
        src: `${saveData.selectedCharacter}`,
        taunts: characters[saveData.selectedCharacter].taunts
    }]

    for(const skin in characters[saveData.selectedCharacter].skins) {
        playerSkins.push(characters[saveData.selectedCharacter].skins[skin])
    }

    for(const skin in playerSkins) {
        const button = document.createElement('div')
        button.classList.add('ccSkin')
        button.innerHTML = `
        <img src="graphics/characters/${playerSkins[skin].src}Portrait.png">
        `
        doge('ccSkins').append(button)
        
        const buttonRect = button.getBoundingClientRect()
        button.onmouseenter = () => {
            tooltip([buttonRect.left + button.offsetWidth / 2, buttonRect.top + button.offsetHeight + 12], playerSkins[skin].name, [{text: 'SKIN', col: '#973a3a'}], '')
        }

        button.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        button.onclick = () => {
            saveData.selectedSkin = skin - 1
            updateCharacterCustomizationCharacter()
        }
    }

    for(const x of ['ccRangeXOffset','ccRangeYOffset','ccRangeRot']) {
        doge(x).onchange = updateRanges
        doge(x).onmousemove = updateRanges
    }
    
    function updateRanges() {
        const posValues = [doge('ccRangeXOffset').value, doge('ccRangeYOffset').value]
        const rotValue = [doge('ccRangeRot').value]

        saveData.cosmetics[currentCosmeticLayer].xOffset = posValues[0]
        saveData.cosmetics[currentCosmeticLayer].yOffset = posValues[1]
        saveData.cosmetics[currentCosmeticLayer].rot = rotValue

        doge(`ccCosmetic${currentCosmeticLayer}`).style.translate = `${posValues[0]*4}px ${posValues[1]*4}px`
        doge(`ccCosmetic${currentCosmeticLayer}`).style.rotate = `${rotValue}deg`
        doge(`ccCosmetic${currentCosmeticLayer}Outline`).style.translate = `${posValues[0]*4}px ${posValues[1]*4}px`
        doge(`ccCosmetic${currentCosmeticLayer}Outline`).style.rotate = `${rotValue}deg`
    }

    updateCharacterCustomizationCharacter()
}

//rip old cosmetic system
function changeCCCosmeticLayer(layer) {
    currentCosmeticLayer = layer

    doge('ccRangeXOffset').value = saveData.cosmetics[currentCosmeticLayer].xOffset
    doge('ccRangeYOffset').value = saveData.cosmetics[currentCosmeticLayer].yOffset
    doge('ccRangeRot').value = saveData.cosmetics[currentCosmeticLayer].rot

    doge('ccCosmetics').querySelectorAll('div').forEach(button => {
        button.style.backgroundColor = 'transparent'    
        button.style.outline = '1px solid grey'
    })
    doge('ccCosmetic'+saveData.cosmetics[currentCosmeticLayer].id).style.backgroundColor = 'rgb(255,255,255,0.1)'
    doge('ccCosmetic'+saveData.cosmetics[currentCosmeticLayer].id).style.outline = '2px solid white'
}

function updateCharacterCustomizationCharacter() {
    let playerSrc = saveData.selectedCharacter
    if(saveData.selectedSkin > -1) {
        playerSrc = characters[saveData.selectedCharacter].skins[saveData.selectedSkin].src
    }

    doge('ccCharacter').src = `graphics/characters/${playerSrc}Portrait.png`
}

function changeCSPage(mod) {
    const pageSize = Number(doge('characterSelectContainer').getAttribute('pageSize'))
    let page = Number(doge('characterSelectContainer').getAttribute('page'))
    page += mod
    
    let charactersUnlocked = 0
    for(const key in characters) {
        charactersUnlocked++
        if(characters[key].unlockable) {
            if(!saveData.stats.unlocked.characters.includes(key) && !saveData.settings.devMode) {
                charactersUnlocked--
            }
        }
    }
    
    if(page > Math.ceil(charactersUnlocked / pageSize)) {
        page = 1
    }
    
    if(page < 1) {
        page = Math.ceil(charactersUnlocked / pageSize)
    }
    
    renderCharacterSelect(page)
}

const gamemodeNames = [
    'Survival',
    'Sprint',
    'Sandbox',
]

let currentGameSettingsMenu = 0
function openGameSettingsMenu(id) {
    renderChallenges()
    currentGameSettingsMenu = Math.min(Math.max(id,0),doge('gameSettingsTabs').children.length-1)
    for(let i = 0; i < doge('gameSettingsTabs').children.length; i++) {
        if(i === currentGameSettingsMenu) {
            doge(`gameSettingsMenu-${i}`).style.display = 'unset'
            doge(`gameSettingsTab${i}`).style.backgroundColor = 'white'
            doge(`gameSettingsTab${i}`).style.color = 'black'
        } else {
            doge(`gameSettingsMenu-${i}`).style.display = 'none'
            doge(`gameSettingsTab${i}`).style.backgroundColor = 'transparent'
            doge(`gameSettingsTab${i}`).style.color = 'white'
        }
    }

    if(id === 0) {
        doge('gameSettingsBack').style.display = 'none'
    } else {
        doge('gameSettingsBack').style.display = 'unset'
    }

    if(id === doge('gameSettingsTabs').children.length-1) {
        doge('gameSettingsNext').innerText = 'PLAY'
        doge('gameSettingsNext').style.width = '100px'
        doge('gameSettingsNext').onclick = () => {
            openMenu('game') 
            startGame()
        }
    } else {
        doge('gameSettingsNext').innerText = 'Next'
        doge('gameSettingsNext').style.width = '75px'
        doge('gameSettingsNext').onclick = () => {
            openGameSettingsMenu(currentGameSettingsMenu+1)
        }

    }

    if(currentGameSettingsMenu === 2) {
        const character = characters[saveData.selectedCharacter]
        doge('gameSettingsSelectedGamemode').innerText = gamemodeNames[saveData.gameSettings.gamemode]
        doge('gameSettingsSelectedCharacter').innerText = characters[saveData.selectedCharacter].name
        doge('gameSettingsSelectedWeapon').innerText = characters[saveData.selectedCharacter].weapon.name
        doge('gameSettingsSelectedCharacterImg').src = `graphics/characters/${saveData.selectedCharacter}Portrait.png`

        doge('gameSettingsSelectedMods').innerHTML = ''
        if(saveData.selectedChallenges.length > 0) {
            for(challenge of saveData.selectedChallenges) {
                const data = challenges[challenge]
    
                const icon = document.createElement('img')
                icon.src = `graphics/challenges/${challenge}.png`
                doge('gameSettingsSelectedMods').append(icon)
            }
        } else {
            doge('gameSettingsSelectedMods').innerHTML = ' None'
        }

        // doge('gameSettingsSelectedChallenge').innerText = challenges[saveData.selectedChallenge].name

        // doge('gameSettingsSelectedChallenge').onmouseenter = () => {
        //     const buttonRect = doge('gameSettingsSelectedChallenge').getBoundingClientRect()
        //     tooltip([buttonRect.left + doge('gameSettingsSelectedChallenge').offsetWidth / 2, buttonRect.top + doge('gameSettingsSelectedChallenge').offsetHeight + 12], challenges[saveData.selectedChallenge].name, [{text: 'CHALLENGE', col: '#661b2f'}], challenges[saveData.selectedChallenge].desc, undefined)
        // }

        // doge('gameSettingsSelectedChallenge').onmouseleave = () => {
        //     doge('tooltip').style.opacity = '0'
        // }

        //janky as hell
        const rect = doge('gameSettingsCharacterContainer').getBoundingClientRect()
        let tooltipWidth = '300px'
        if(character.pros || character.cons || character.info) {
            tooltipWidth = '500px'
        }

        doge('gameSettingsCharacterContainer').onmouseenter = () => {
            tooltip([rect.left + doge('gameSettingsCharacterContainer').offsetWidth / 2,rect.bottom + 25],characters[saveData.selectedCharacter].name, [{text: characters[saveData.selectedCharacter].tagList[0].text, col: characters[saveData.selectedCharacter].tagList[0].col}], 
                `
                <div style="width: ${tooltipWidth}; margin-top: 5px;">
                    ${characters[saveData.selectedCharacter].desc ?? ''}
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

        doge('gameSettingsCharacterContainer').onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }
    }
} openGameSettingsMenu(currentGameSettingsMenu)

function selectGamemode(gm) {
    for(let i = 0; i <= gamemodeNames.length-1; i++) {
        if(i !== gm) {
            doge(`gameSettingsGM${i}`).setAttribute('selected','false')
        } else {
            doge(`gameSettingsGM${i}`).setAttribute('selected','true')
        }
    }
    saveData.gameSettings.gamemode = gm
} selectGamemode(0)

function renderChallenges() {
    if(saveData.gameSettings.gamemode === 3) {
        saveData.selectedChallenge = 'none'
    }

    doge('gameSettingsChallenges').innerHTML = ''

    for(const key in challenges) {
        const button = document.createElement('div')
        button.innerHTML = `
            <img src="graphics/challenges/${key}.png">
            <span class="challengeNum" style="scale: ${Number(saveData.selectedChallenges.includes(key))}">${saveData.selectedChallenges.indexOf(key)+1}</span>
        `
        button.classList.add('gameSettingsChallenge')
        button.challengeKey = key

        doge('gameSettingsChallenges').append(button)

        if(saveData.selectedChallenges.includes(key)) {
            button.style.backgroundColor = 'white'
            button.querySelector('img').style.filter = 'invert()'
        }

        button.onmouseenter = () => {
            const buttonRect = button.getBoundingClientRect()
            tooltip([buttonRect.left + button.offsetWidth / 2, buttonRect.top + button.offsetHeight + 12], challenges[key].name, [{text: 'MOD', col: '#1b6656'}], challenges[key].desc, undefined)
        }

        button.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        button.onclick = () => {
            if(saveData.gameSettings.gamemode === 3) {
                createNotification('Whoops!','Challenges are not availble in the tutorial!')
            } else if(saveData.settings.presentationMode) {
                createNotification('Whoops!','Challenges are not availble in presentation mode!')
            } else {
                if(saveData.selectedChallenges.includes(key)) {
                    saveData.selectedChallenges.splice(saveData.selectedChallenges.indexOf(key),1)
                    DeBread.playSound('audio/checkboxUncheck.mp3')
                } else {
                    saveData.selectedChallenges.push(key) 
                    DeBread.playSound('audio/checkboxCheck.mp3')
                }
    
                doge('gameSettingsChallenges').querySelectorAll('div').forEach(div => {
                    if(saveData.selectedChallenges.includes(div.challengeKey)) {
                        div.style.backgroundColor = 'white'
                        div.querySelector('img').style.filter = 'invert()'
                        div.querySelector('span').innerText = saveData.selectedChallenges.indexOf(div.challengeKey)+1
                        div.querySelector('span').style.scale = '1'

                    } else {
                        div.style.backgroundColor = 'transparent'
                        div.querySelector('img').style.filter = 'unset'
                        div.querySelector('span').style.scale = '0'
                    }
                })
            }

            save()
        }
    }
}

const creditsHTML = `
    <div style="display: flex; align-items: center; flex-direction: column;">
        <img src="graphics/ui/logo.png" width=175>
        <span>By <a href="https://debread.space/" target="_blank">Fella 🦝</a></span>
    </div>
    <span>Music Composer: <a href="https://guns.lol/bmoney.squire" target="_blank">B-Money</a></span><br>
    <span>Background Shader: From <a href="https://www.playbalatro.com/" target="_blank">Balatro</a>, rewritten by <a href="https://xemantic.github.io/shader-web-background/" target="_blank">xemantic</a></span><br>
    <span>Additional Textures: <a href="https://plinkel.neocities.org/" target="_blank">Plinkel</a>, Ghosty, <a href="https://www.youtube.com/@redjive2/" target="_blank">Redjive2</a></span><br>
    <span>Additional SFX: </span><a href="https://www.youtube.com/@redjive2/" target="_blank">Redjive2</a>, <a href="https://guns.lol/bmoney.squire" target="_blank">B-Money</a>, <a href="https://yeen.town/@plagued_lore">Lore</a><br>
    <span>Playtesters: Nova, TrueSkywalkr, Dottr, <a href="https://plinkel.neocities.org/" target="_blank">Plinkel</a></span>, ExistingSelf, <a href="https://www.youtube.com/@redjive2/" target="_blank">Redjive2</a><br>
    <span>Save filler: </span><a href="https://www.youtube.com/@redjive2/" target="_blank">Redjive2</a><br>
    <span>Special thanks: </span><a href="https://yeen.town/@Chalkllate" target="_blank">Jake</a> Bobby, and Drew Freeman 🔥<br>
    <span>💖 Supporters: Lore, xX_DeBread_H8ER_Xx</span><br>
    <button onclick="openPrompt('Character Credits', getCharacterCreditsHTML(), [{text: 'Back', onclick: () => {openPrompt('Credits', creditsHTML, [{text: 'Close', onclick: () => {closePrompt()}}], [500,375])}}], [400,500])">Characters</button>
`

const creditProfiles = {
    debread: {
        name: 'Fella',
        socials: {
            Website: 'https://debread.space/',
            Twitter: 'https://twitter.com/notdebread',
            YEEN_TOWN: 'https://yeen.town/@debread',
            Discord_Server: 'https://discord.gg/ecCBTRD2hN',
        }
    },
    plinkel: {
        name: 'Plinkel',
        socials: {
            Website: 'https://plinkel.neocities.org/',
            YEEN_TOWN: 'https://yeen.town/@plinkel',
        }
    },
    nyan: {
        name: 'Nyan',
        socials: {
            Twitter: 'https://twitter.com/JakobNyan'
        }
    },
    jaden: {
        name: 'Jaden',
        socials: {}
    },
    peep: {
        name: 'Peep',
        socials: {
            Twitter: 'https://twitter.com/LePeeperSauvage'
        }
    },
    slip: {
        name: 'Slip',
        socials: {}
    },
    redjive: {
        name: 'Redjive2',
        socials: {
            YouTube_Channel: 'https://www.youtube.com/@redjive2'
        }
    },
    garn: {
        name: 'Garn47',
        socials: {
            Twitter: 'https://twitter.com/Garn47',
            Game: 'https://floombo.itch.io/garn47'
        }
    },
    edmund: {
        name: 'Edmund McMillen',
        socials: {
            Twitter: 'https://twitter.com/edmundmcmillen',
            Website: 'https://edmundmcmillen.tumblr.com/'
        }
    },
    jas: {
        name: 'jas',
        socials: {}
    },
    isaac: {
        name: 'Edmund McMillen',
        socials: {
            Twitter: 'https://twitter.com/edmundmcmillen',
            TBOI_Steam_Page: 'https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/',
        }
    },
    erix: {
        name: 'erix',
        socials: {
            Twitter: 'https://twitter.com/erixmeows',
            Carrd: 'https://erixmeows.carrd.co/'
        }
    },
    walf: {
        name: 'GrayWalf',
        socials: {
            Twitter: 'https://twitter.com/gray_walf',
            YouTube_Channel: 'https://www.youtube.com/channel/UCnXp9XjA0CDeyCOiNhFjTEg',
            Twitch: 'https://www.twitch.tv/graywalf'
        }
    },
    chalk: {
        name: 'Chalk',
        socials: {
            YEEN_TOWN: 'https://yeen.town/@Chalkllate'
        }
    },
    lore: {
        name: 'Lore',
        socials: {
            YEEN_TOWN: 'https://yeen.town/@plagued_lore'
        }
    },
    remagworc: {
        name: 'Remagworc',
        socials: {
            YouTube_Channel: 'https://www.youtube.com/channel/UCoO3xGSGzkEZILV0kwjY2UQ'
        }
    },
    krazy: {
        name: 'Krazy',
        socials: {
            Bluesky: 'https://bsky.app/profile/did:plc:eyiwixsbgexry6sybk6axcph'
        }
    },
    bean: {
        name: 'Bean',
        socials: {
            Twitter: 'https://twitter.com/bean_casual02',
            Bluesky: 'https://bsky.app/profile/did:plc:r726g5ortmkfxnzzolgyhigt'
        },
    },
    fancyman: {
        name: 'Fancyman',
        socials: {
            twitter: 'https://twitter.com/PhoenixFire135'
        }
    },
    allx: {
        name: 'Allx',
        socials: {
            Bluesky: 'https://bsky.app/profile/did:plc:t7dcy24ueduvzy4zjqcpu4ax'
        }
    },
    dottr: {
        name: 'dottr',
        socials: {
            Twitter: 'https://twitter.com/Dottr__',
            Twitch: 'https://www.twitch.tv/dottr_',
            Bluesky: 'https://bsky.app/profile/did:plc:mjtjll6lpnvpvwner5ehcbv7',
            YEEN_TOWN: 'https://yeen.town/@dottr' 
        }
    },
    skunk: {
        name: 'UnlivingSkunk',
        socials: {
            YouTube_Channel: 'https://www.youtube.com/channel/UCdaQIpqsr5aMWKPXV2NvrFg',
            Twitter: 'https://x.com/UnlivingSkunk',
            Steam: 'https://steamcommunity.com/profiles/76561198324517387',
            Twitch: 'https://www.twitch.tv/unlivingskunk',
            TikTok: 'https://www.tiktok.com/@unlivingskunk',
            Reddit: 'https://www.reddit.com/u/UnlivingSkunk',
            GitHub: 'https://github.com/UnlivingSkunk',
            Spotify: 'https://open.spotify.com/user/31rjvljm22fq3mw37xqlgzfhgdgm',
            Ebay: 'https://www.ebay.com/usr/unlivingskunk',
        }
    },
    udev: {
        name: 'udev',
        socials: {}
    },
    robin: {
        name: 'Robin',
        socials: {}
    },
    wasp: {
        name: 'Wasp',
        socials: {}
    },
    wolff: {
        name: 'Wolff',
        socials: {}
    },
    chip: {
        name: 'Chip',
        socials: {
            Twitter: 'https://twitter.com/Sirchipsicle'
        }
    },
    frommief: {
        name: 'frommief',
        socials: {}
    },
    skywalkr: {
        name: 'Skywalkr',
        socials: {}
    },
    fae: {
        name: 'Fae',
        socials: {}
    },
    kadence: {
        name: 'Kadence',
        socials: {
            itchDOTio: 'https://hkaden.itch.io/'
        }
    },
    corvid: {
        name: 'Corvid',
        socials: {}
    },
    tobyfox: {
        name: 'Toby Fox',
        socials: {}
    },
    ych: {
        name: 'YCH',
        socials: {
            "car - Garn47 (Twitter)": 'https://twitter.com/Garn47',
            "car - Garn47 (itch.io)": 'https://floombo.itch.io/garn47',
            "Krazy (Bluesky)": 'https://bsky.app/profile/did:plc:eyiwixsbgexry6sybk6axcph',
            "Glorp - HKaden (itch.io)": 'https://hkaden.itch.io/'
        }
    }
}

const characterCredits = {
    debread: 'debread',
    undead_bread: 'debread',
    fella: 'debread',
    plonk: 'plinkel',
    ashton: 'plinkel',
    tammy: 'plinkel',
    lorna: 'plinkel',
    tana: 'plinkel',
    luke: 'plinkel',
    nyan: 'nyan',
    jaden: 'jaden',
    peep: 'peep',
    slip: 'slip',
    sasha: 'redjive',
    sasha_smasher: 'redjive',
    the_horse: 'debread',
    isaac: 'edmund',
    jasp: 'jas',
    erix: 'erix',
    walf: 'walf',
    jake: 'chalk',
    lore: 'lore',
    crow: 'remagworc',
    bean: 'bean',
    phoenix: 'fancyman',
    allx: 'allx',
    dottr: 'dottr',
    skunk: 'skunk',
    udev: 'udev',
    snorp: 'robin',
    wasp: 'wasp',
    chip: 'chip',
    hana: 'frommief',
    skywalkr: 'skywalkr',
    friend: 'tobyfox',
    tutorialist: 'debread',
    ych: 'ych'
}

function getCharacterCreditsHTML() {
    const outerBody = document.createElement('div')
    const body = document.createElement('div')
    addStyles(body, {
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
        overflowY: 'scroll',
        height: '425px'
    })
    for(const key in characterCredits) {
        const section = document.createElement('div')
        section.classList.add('creditsCharacter')
        section.innerHTML = `
            <div style="display: flex; gap: 5px;">
                <img src="graphics/characters/${key}Portrait.png">
                <div style="line-height: 1;">
                    <span style="font-weight: 700;">${characters[key].name}</span><br>
                    <span style="font-size: 0.9em;"> By ${creditProfiles[characterCredits[key]].name}</span>
                </div>
            </div>
            <button onclick="openCharacterCredit('${characterCredits[key]}')">Socials</button>
        `

        if(Object.keys(creditProfiles[characterCredits[key]].socials).length === 0) {
            section.querySelector('button').remove()
        }

        body.append(section)
    }

    outerBody.append(body)
    return outerBody.innerHTML
}

function openCharacterCredit(author) {
    const outerBody = document.createElement('div')
    const body = document.createElement('div')

    for(const key in creditProfiles[author].socials) {
        const social = creditProfiles[author].socials[key]

        const div = document.createElement('div')
        addStyles(div, {
            display: 'flex',
            justifyContent: 'space-between',
            gap: '5px',
            alignItems: 'center',
            whiteSpace: 'nowrap'
        })
        div.innerHTML = `
            <span>${key.replaceAll('_',' ').replace('DOT','.')}</span>
            <div class="coolLine"></div>
            <button onclick="window.open('${social}')">Open</button>
        `

        body.append(div)
    }


    outerBody.append(body)
    openPrompt(creditProfiles[author].name+'\'s Socials',outerBody.innerHTML,[{text: 'Back', onclick: () => {openPrompt('Character Credits', getCharacterCreditsHTML(), [{text: 'Back', onclick: () => {openPrompt('Credits', creditsHTML, [{text: 'Close', onclick: () => {closePrompt()}}], [500,350])}}], [400,500])}}])
}

const settingsHTML = `
    <div id="settings">
        <div style="display: flex; gap: 5px; padding-bottom: 5px; border-bottom: 1px solid grey; height: 24px;">
            <button onclick="openSettingsMenu('general')">General</button>
            <button onclick="openSettingsMenu('accessibility')">Customization</button>
            <button onclick="openSettingsMenu('performance')">Performance</button>
            <button onclick="openSettingsMenu('sound')">Sound</button>
            <button onclick="openSettingsMenu('fun')">Fun</button>
            <button onclick="openSettingsMenu('account')">Account</button>
        </div>
        <div class="settingsSection" id="settingsSection-general">
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-showGameQuitWarning"></div>
                <div class="settingsCheckboxInfo">
                    <span>Show game quit/restart warning</span>
                    <span>Displays a popup before allowing you to quit/restart the game.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-showPowerItemWarning"></div>
                <div class="settingsCheckboxInfo">
                    <span>Show Power Item replacement warning</span>
                    <span>Displays a popup before allowing you to replace your current Power Item.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-showGameOverflow"></div>
                <div class="settingsCheckboxInfo">
                    <span>Show area overflow</span>
                    <span>Displays area objects located outside of the game bounds.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-skunkMode"></div>
                <div class="settingsCheckboxInfo">
                    <span>Skunk Mode</span>
                    <span>"Fixes" keybinds.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-autoReload"></div>
                <div class="settingsCheckboxInfo">
                    <span>Auto Reload</span>
                    <span>Enables reloading when left clicking at 0 ammo.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-debug"></div>
                <div class="settingsCheckboxInfo">
                    <span>Debug Mode</span>
                    <span>Shows debugging information in-game.</span>
                </div>
            </div>
        </div>
        <div class="settingsSection" id="settingsSection-accessibility">
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-showStyleBonuses"></div>
                <div class="settingsCheckboxInfo">
                    <span>Show style bonuses</span>
                    <span>Shows specific style bonuses under the score display.</span>
                </div>
            </div>
            <div class="settingsRangeContainer" id="playerProjectileOpacityRangeContainer">
                <div>
                    <span style="font-weight: 700;">Player projectile opacity: </span>
                    <span id="sr-playerProjectileOpacity-label">???</span>
                </div>
                <div class="coolLine"></div>
                <input type="range" min="0" step="0.05" max="1" id="sr-playerProjectileOpacity">
            </div>
            <div class="settingsRangeContainer" id="enemyProjectileOpacityRangeContainer">
                <div>
                    <span style="font-weight: 700;">Enemy projectile opacity: </span>
                    <span id="sr-enemyProjectileOpacity-label">???</span>
                </div>
                <div class="coolLine"></div>
                <input type="range" min="0" step="0.05" max="1" id="sr-enemyProjectileOpacity">
            </div>
        </div>
        <div class="settingsSection" id="settingsSection-performance">
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-weaponEasing"></div>
                <div class="settingsCheckboxInfo">
                    <span>Weapon easing</span>
                    <span>Makes the weapon smoothly move between postions. Disable if weapon position seems jittery or lags behind.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-enemyEasing"></div>
                <div class="settingsCheckboxInfo">
                    <span>Enemy easing</span>
                    <span>Makes enemies smoothly move between postions. Disable if enemies seem jittery.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-hidePopupTexts"></div>
                <div class="settingsCheckboxInfo">
                    <span>Hide popup texts</span>
                    <span>Hides damage numbers.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-reduceExplosionEffects"></div>
                <div class="settingsCheckboxInfo">
                    <span>Reduce explosion effects</span>
                    <span>Stops explosion shockwaves from being created.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-disableBackdropFilters"></div>
                <div class="settingsCheckboxInfo">
                    <span>Disable CSS backdrop filters</span>
                    <span>Disables the resource intensive backdrop-filter CSS property.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-disablePoisonFieldAnimations"></div>
                <div class="settingsCheckboxInfo">
                    <span>Disable poison field animations</span>
                    <span>Disables the poison field creation animation.</span>
                </div>
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-particles"></div>
                <div class="settingsCheckboxInfo">
                    <span>Particles</span>
                    <span>Enhances graphics using canvas drawn particles.</span>
                </div>
            </div>
            <div class="settingsRangeContainer" id="particlesRangeContainer">
                <div>
                    <span style="font-weight: 700;">Particle limit: </span>
                    <span id="sr-particleLimit-label">???</span>
                </div>
                <div class="coolLine"></div>
                <input type="range" min="0" step="1000" max="10000" id="sr-particleLimit">
            </div>
        </div>
        <div class="settingsSection" id="settingsSection-sound">
            <div class="settingsRangeContainer" id="musicVolumeRangeContainer">
                <div>
                    <span style="font-weight: 700;">Music volume: </span>
                    <span id="sr-musicVolume-label">???</span>
                </div>
                <div class="coolLine"></div>
                <input type="range" min="0" step="0.01" max="1" id="sr-musicVolume">
            </div>
            <div class="settingsRangeContainer" id="sfxVolumeRangeContainer">
                <div>
                    <span style="font-weight: 700;">SFX volume: </span>
                    <span id="sr-sfxVolume-label">???</span>
                </div>
                <div class="coolLine"></div>
                <input type="range" min="0" step="0.01" max="1" id="sr-sfxVolume">
            </div>
            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-disableAmenBreak"></div>
                <div class="settingsCheckboxInfo">
                    <span>Disable CD Amen Break</span>
                    <span>Disables the sound effect from Lore's CD power item.</span>
                </div>
            </div>
        </div>
        <div class="settingsSection" id="settingsSection-fun">
            <span>Enemy voice lines:</span>
            <select id="sdd-enemyVoiceLines">
                <option>
                    <span>none</span>
                </option>
                <option>
                    <span>Dottr</span>
                </option>
                <option>
                    <span>Plinkel</span>
                </option>
            </select>
            <br>
            <!--<span>Consumable voice lines:</span>
            <select id="sdd-consumableVoiceLines">
                <option>
                    <span>none</span>
                </option>
                <option>
                    <span>Dottr</span>
                </option>
            </select>-->
            <!--<div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-announceCharacter"></div>
                <div class="settingsCheckboxInfo">
                    <span>Announce selected character</span>
                    <span>Whenever you select a character, their name is announced, like SSB.</span>
                </div>
            </div>-->
        </div>
        <div class="settingsSection" id="settingsSection-account">
            <button onclick="tryDeleteSave()">Delete Save</button>

            <div class="settingsCheckboxContainer">
                <div class="genericCheckbox" id="scb-devMode"></div>
                <div class="settingsCheckboxInfo">
                    <span>Dev Mode</span>
                    <span>Displays locked characters and items.</span>
                </div>
            </div>
        </div>
    </div>
`

function tryDeleteSave() {
    openPrompt('Woah!','Are you sure you want to delete your save????',[{text: 'NO PLEASE DONT', onclick: () => {openSettings()}}, {text: 'Yeah :(', onclick: () => {deleteSave()}}])
}

function openSettings() {
    openPrompt('Settings', settingsHTML, [{text: "Close", onclick: () => {closePrompt()}}], [500, 400])
    openSettingsMenu('general')

    doge('prompt').querySelectorAll('.genericCheckbox').forEach(checkbox => {
        const setting = checkbox.id.replace('scb-','')
        //Set to current values
        checkbox.checked = saveData.settings[setting]
        checkbox.setAttribute('checked', checkbox.checked) //idk either //edit after two years; i actually do know now but im too lazy to fix it, most of this is ripped straight from Goober Shooter 1

        //On click stuff
        checkbox.onclick = () => {
            checkbox.checked = !checkbox.checked
            checkbox.setAttribute('checked', checkbox.checked)
            saveData.settings[setting] = checkbox.checked

            if(checkbox.checked) {
                DeBread.playSound('audio/checkboxCheck.mp3')
            } else {
                DeBread.playSound('audio/checkboxUncheck.mp3')
            }

            updateSettings()
            save()
            updateUI()
        }
    })

    doge('prompt').querySelectorAll('select').forEach(dropdown => {
        const setting = dropdown.id.replace('sdd-','')
        dropdown.value = saveData.settings[setting]

        dropdown.onchange = () => {
            saveData.settings[setting] = dropdown.value
            save()
        }
    })
    
    doge('prompt').querySelectorAll('.settingsRangeContainer input').forEach(range => {
        const setting = range.id.replace('sr-','')
        range.value = saveData.settings[setting]
        doge(`sr-${setting}-label`).innerText = range.value
        range.onchange = update
        range.onmousemove = update

        function update() {
            const beforeValue = saveData.settings[setting]
            doge(`sr-${setting}-label`).innerText = range.value
            saveData.settings[setting] = range.value
            
            if(beforeValue !== saveData.settings[setting]) {
                DeBread.playSound('audio/sliderTick.mp3')
                save()
            }

            updateSettings()
        }
    })
}

function openSettingsMenu(menu) {
    if(doge('settings')) {
        doge('settings').querySelectorAll('.settingsSection').forEach(section => {
            section.style.display = 'none'
        })

        doge(`settingsSection-${menu}`).style.display = 'unset'
        updateSettings()
    }
}

function updateSettings() {
    if(saveData.settings.debug) {
        doge('gameDebug').style.display = 'unset'
        doge('performanceDebug').style.display = 'unset'
    } else {
        doge('gameDebug').style.display = 'none'
        doge('performanceDebug').style.display = 'none'
    }

    if(saveData.settings.weaponEasing) {
        doge('weapon').style.transition = 'left linear 100ms, top linear 100ms, scale ease-in-out 500ms'
        doge('meleeHitbox').style.transition = 'left linear 100ms, top linear 100ms, scale ease-in-out 500ms'
    } else {
        doge('weapon').style.transition = 'scale ease-in-out 500ms'
        doge('meleeHitbox').style.transition = 'scale ease-in-out 500ms'
    }

    if(saveData.settings.showGameOverflow) {
        doge('area').style.overflow = 'visible'
    } else {
        doge('area').style.overflow = 'hidden'
    }

    if(saveData.settings.skunkMode) {
        saveData.keybinds.melee = ' '
    } else {
        saveData.keybinds.melee = 'f'
    }

    if(doge('particlesRangeContainer')) {
        if(saveData.settings.particles) {
            doge('particlesRangeContainer').style.display = 'flex'
        } else {
            doge('particlesRangeContainer').style.display = 'none'
        }
    }

    if(saveData.settings.disableBackdropFilters) {
        const style = document.createElement('style')
        style.classList.add('backdropFilterStyle')
        style.innerHTML = `
            * {
                backdrop-filter: none !important;
            }
        `
        document.head.append(style)

        doge('area').style.cursor = 'crosshair'
        doge('tooltip').style.backgroundColor = 'black'
        doge('prompt').style.backgroundColor = 'black'
    } else {
        document.head.querySelectorAll('.backdropFilterStyle').forEach(style => {
            style.remove()
        })

        doge('area').style.cursor = 'none'
        doge('tooltip').style.backgroundColor = 'rgb(0,0,0,0.75)'
        doge('prompt').style.backgroundColor = 'rgb(0,0,0,0.75)'
    }

    if(currentTrack) {
        tracks[currentTrack].volume = saveData.settings.musicVolume
    }

    renderStats()
} updateSettings()

const collectionHTML = `
    <div style="display: flex; gap: 5px;" id="collectionTabs">
        <button onclick="renderCollectionItems(upgrades, saveData.stats.collection.items, 'upgrades')">Items</button>
        <button onclick="renderCollectionItems(powerItems, saveData.stats.collection.powerItems, 'powerItems')">Power Items</button>
        <button onclick="renderCollectionItems(elixirs, saveData.stats.collection.elixirs, 'elixirs')">Elixirs</button>
        <button onclick="renderCollectionItems(consumables, saveData.stats.collection.consumables, 'consumables')">Consumables</button>
        <button onclick="renderCollectionCharacters()">Characters</button>
    </div>
    <div id="collectionList">

    </div>
    <button style="position: absolute; left: 5px; bottom: 5px; z-index: 5;" onclick="closePrompt()">Close</button>
    <div id="collectionFooterContainer">
        <span id="collectionProgressTitle">PROGRESS</span>
        <div id="collectionProgressBar">
            <span id="collectionProgressBarText">-/0 (0%)</span>
            <div id="innerCollectionProgressBar" style="width: 0%;"></div>
        </div>
    </div>
`

function openCollection() {
    openPrompt('Collection', collectionHTML, [], [500,300])
    renderCollectionItems(upgrades, saveData.stats.collection.items, 'upgrades')
}

function renderCollectionItems(targetList, collectedList, texturePath) {
    doge('collectionList').innerHTML = ''
    let itemsUnlocked = 0
    let totalItems = 0

    let itemNum = 0
    for(const rarity in targetList) {
        for(const key in targetList[rarity]) {
            const item = targetList[rarity][key]
            const div = document.createElement('div')
            addStyles(div, {
                border: '2px solid grey',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '50px',
                height: '50px',
                scale: '0',
                animation: `shopItemIn 500ms cubic-bezier(0,1,.5,1) 1 ${itemNum*15}ms forwards`
            })

            let textureExtension = 'png'
            if(item.animatedTexture) textureExtension = 'gif'
            div.innerHTML = `<img src="graphics/${texturePath}/${key}.${textureExtension}" style="width: 32px;">`

            if(rarity === '4') {
                div.style.animation = `mythicBorder 5s linear infinite forwards, shopItemIn 500ms cubic-bezier(0,1,.5,1) 1 ${itemNum*15}ms forwards`
                div.querySelector('img').style.animation = 'mythicGlow 5s linear infinite forwards'
            } else {
                div.style.boxShadow = `inset 0px 0px 0px 3px ${rarities[rarity].color}`
                div.querySelector('img').style.filter = `drop-shadow(0px 0px 5px ${rarities[rarity].color})`
            }

            let isBought = false
            let timesBought = 0

            for(const constipationProclamation in collectedList) {
                const collectionItem = collectedList[constipationProclamation]
                timesBought = collectionItem.count

                if(collectionItem.name === item.name) {
                    isBought = true
                    itemsUnlocked++
                    break
                }
            }

            if(rarity !== '5') {
                doge('collectionList').append(div)
                totalItems++
            }

            if(isBought || saveData.settings.devMode) {
                div.onmouseenter = () => {
                    const itemRect = div.getBoundingClientRect()
                    let itemName = item.name
                    if(typeof item.name === 'function') {
                        itemName = item.name()
                    }
    
                    let itemDesc = item.desc
                    if(typeof item.desc === 'function') {
                        itemDesc = item.desc()
                    }

                    if(item === upgrades[6].error) {
                        itemDesc += '<br><br>(Applies 2-5 random, non-mythic upgrades, each rarity having equal chance to be chosen)'
                    }
    
                    tooltip(
                        [itemRect.left + div.offsetWidth / 2, itemRect.bottom + 10],
                        itemName,
                        [],
                        itemDesc + `<br><br>Bought ${formatNumber(timesBought)} times`
                    )

                }
                
                div.onmouseleave = () => {
                    doge('tooltip').style.opacity = '0'
                }

                if(!isBought) {
                    div.style.opacity = '0.25'
                }
            } else {
                div.querySelector('img').src = 'graphics/icons/unknown.png'
                div.querySelector('img').style.filter = 'brightness(50%)'
            }

            itemNum++
        }
    }

    doge('collectionProgressBarText').innerText = `${itemsUnlocked}/${totalItems} (${DeBread.round(itemsUnlocked/totalItems*100,1)}%)`
    doge('innerCollectionProgressBar').style.width = itemsUnlocked/totalItems*100 + '%'

    doge('collectionList').scrollTop = 0
}

function renderCollectionCharacters() {
    doge('collectionList').innerHTML = ''
    let charactersUnlocked = 0
    let characterNum = 0
    for(const key in characters) {
        const character = characters[key]
        const div = document.createElement('div')
        addStyles(div, {
            border: '2px solid grey',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '50px',
            height: '50px',
            scale: '0',
            animation: `shopItemIn 500ms cubic-bezier(0,1,.5,1) 1 ${characterNum*15}ms forwards`
        })

        div.innerHTML = `<img src="graphics/characters/${key}Portrait.png" style="width: 32px;">`

        let characterUnlocked = false
        if(character.unlockable) {
            if(saveData.stats.unlocked.characters.includes(key)) {
                characterUnlocked = true
            }
        } else {
            characterUnlocked = true
        }

        if(characterUnlocked || saveData.settings.devMode) {
            div.onmouseenter = () => {
                const itemRect = div.getBoundingClientRect()

                tooltip(
                    [itemRect.left + div.offsetWidth / 2, itemRect.bottom+10],
                    character.name,
                    [],
                    `
                        <div style="display: flex; justify-content: space-between;">
                            <span>${character.desc ?? ''}</span>
                            <img src="graphics/characters/${key}PortraitLarge.png" style="translate: 5px 5px;">
                        </div>    
                    `
                )
            }

            div.onmouseleave = () => {
                doge('tooltip').style.opacity = '0'
            }

            if(!characterUnlocked) {
                div.style.opacity = '0.25'
            } else {
                charactersUnlocked++
            }
        } else {
            div.querySelector('img').src = 'graphics/icons/unknown.png'
            div.querySelector('img').style.filter = 'brightness(50%)'
        }

        doge('collectionList').append(div)

        characterNum++
    }

    doge('collectionProgressBarText').innerText = `${charactersUnlocked}/${Object.keys(characters).length} (${DeBread.round(charactersUnlocked/Object.keys(characters).length*100,1)}%)`
    doge('innerCollectionProgressBar').style.width = charactersUnlocked/Object.keys(characters).length*100 + '%'

    doge('collectionList').scrollTop = 0
}

function openAchievements() {
    openPrompt('Achievements', collectionHTML, [], [650,500])
    doge('collectionTabs').style.display = 'none'
    doge('collectionList').style.maxHeight = '455px'

    let achievementStatus = [0,0]
    for(const key in achievements) {
        const achievement = achievements[key]

        const div = document.createElement('div')
        div.classList.add('ach')
        div.innerHTML = `
            <img src="graphics/achievements/${key}.png">
            <div class="achText">
                <strong>${achievement.name}</strong>
                <span>${achievement.desc}</span>
            </div>
        `

        if(achievement.unlock) {
            const lock = document.createElement('div')
            lock.innerText = '🔓'
            addStyles(lock, {
                position: 'absolute',
                top: '5px',
                right: '5px',
            })

            div.append(lock)
        }

        let unlocked = false
        if(!saveData.achievements.includes(key)) {
            div.style.border = '2px solid rgb(50,50,50)'
            div.style.color = 'grey'
            div.querySelector('img').style.filter = 'grayscale() brightness(50%)'

            achievementStatus[1]++
        } else {
            achievementStatus[0]++
            unlocked = true
        }

        doge('collectionList').append(div)
    
        div.onmouseenter = () => {
            let tag = []
            let desc = achievement.desc
            if(achievement.unlock) {
                desc += `<br><br>
                <div>Unlocks<br>
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 5px;">
                        <strong style="white-space: nowrap;">${achievement.unlock.name}</strong>
                        <div class="coolLine"></div>
                        <div style="width: 32px; display: flex; justify-content: center; align-items: center;">
                            <img src="${achievement.unlock.src}" style="width: 32px !important;">
                        </div>
                    </div>
                </div>
                ${achievement.unlock.data.desc ?? ''}`
            }

            if(unlocked) {
                tag = [
                    {
                        text: ['COMPLETED'],
                        col: '#37683a'
                    }
                ]
            }

            const divRect = div.getBoundingClientRect()
            tooltip(
                [divRect.left + div.offsetWidth / 2, divRect.bottom + 10], 
                achievement.name, 
                tag, 
                desc
            )
        }

        div.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }
    }

    const percent = achievementStatus[0] / (achievementStatus[0]+achievementStatus[1])
    doge('collectionProgressBarText').innerText = `${achievementStatus[0]}/${Object.keys(achievements).length} (${DeBread.round(percent*100,1)}%)`
    doge('innerCollectionProgressBar').style.width = percent*100+'%'
}

function openStats() {
    let upgradesBought = 0
    for(upgrade of saveData.stats.collection.items) {
        upgradesBought += upgrade.count
    }

    openPrompt(
        'Statistics',
        `
            <div style="display: flex; gap: 5px;">
                <div class="statSection">
                    <div class="statStat">
                        <span>Enemies killed:</span>
                        <span>${formatNumber(saveData.stats.list.Enemies_Killed)}</span>
                    </div>
                    <div class="statStat">
                        <span>Shop rerolls:</span>
                        <span>${formatNumber(saveData.stats.list.Times_Rerolled)}</span>
                    </div>
                    <div class="statStat">
                        <span>Deaths:</span>
                        <span>${formatNumber(saveData.stats.list.Times_Died)}</span>
                    </div>
                    <div class="statStat">
                        <span>Items bought:</span>
                        <span>${formatNumber(upgradesBought)}</span>
                    </div>
                    <div class="statStat">
                        <span>Candies picked up:</span>
                        <span>${formatNumber(saveData.stats.list.candiesPickedUp)}</span>
                    </div>
                </div>
                <div class="statSection">
                    <span>Item distribution</span>
                    <div id="statsUpgradeList"></div>
                </div>
            </div>
        `,
        [
            {
                text: 'Close',
                onclick: () => {closePrompt()}
            }
        ],
        [650,350]
    )

    if(Object.keys(saveData.stats.collection.items).length > 0) {
        let allUpgrades = []
        for(let r = 0; r < 5; r++) {
            for(const key in upgrades[r]) {
                allUpgrades.push({data: upgrades[r][key], key: key})
            }
        }
    
        let filteredUpgrades = []
        for(const upgrade of allUpgrades) {
            for(const colUpgrade of saveData.stats.collection.items) {
                if(upgrade.data.name === colUpgrade.name) {
                    filteredUpgrades.push({...upgrade, ...{count: colUpgrade.count}})
                }
            }
        }
    
        let sortedUpgrades = filteredUpgrades.sort((a, b) => b.count - a.count);
        let highestValue = sortedUpgrades[0].count
    
        for(const upgrade of sortedUpgrades) {
            const div = document.createElement('div')
            div.classList.add('statUpgrade')
            div.innerHTML = `
                <img src="graphics/upgrades/${upgrade.key}.png">
                <div class="statUpgradeBar">
                    <div style="width: ${upgrade.count / highestValue*100}%;">
                        <span style="right: 0px;">${upgrade.count}</span>
                    </div>
                </div>
            `
    
            if(upgrade.count / highestValue <= 0.15) {
                addStyles(div.querySelector('span'), {
                    translate: '25px 0px',
                    marginRight: '0',
                    color: 'white'
                })
            }
    
            doge('statsUpgradeList').append(div)
        }
    } else {
        doge('statsUpgradeList').innerHTML = 'You haven\'t bought any items yet!'
    }
}