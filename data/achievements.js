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
        desc: 'Hit enemies 10 times with the one projectile.',
    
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

        unlock: {
            type: 'Item',
            name: 'Wizard Hat',
            src: 'graphics/upgrades/wizard_hat.png',
            data: upgrades[3].wizard_hat
        },

        run: () => {
            unlock('items',upgrades[3].wizard_hat,'wizard_hat')
        }
    },
    jaden_Perfection: {
        name: 'Jaden Perfection',
        desc: 'Beat wave 100 using Jaden.',
        difficulty: 0,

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

        unlock: {
            type: 'Power Item',
            name: 'Tennis Ball',
            src: 'graphics/powerItems/tennis_ball.png',
            data: powerItems[1].tennis_ball
        },

        run: () => {
            unlock('powerItems',powerItems[1].tennis_ball,'tennis_ball')
        }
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

        unlock: {
            type: 'Item',
            name: 'Bean',
            src: 'graphics/upgrades/bean.png',
            data: upgrades[1].bean
        },

        run: () => {
            unlock('items',upgrades[1].bean,'bean')
        }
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

        unlock: {
            type: 'Power Item',
            name: 'Mysterious Goop',
            src: 'graphics/powerItems/mysterious_goop.png',
            data: powerItems[3].mysterious_goop
        },

        run: () => {
            unlock('powerItems',powerItems[3].mysterious_goop,'mysterious_goop')
        },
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
