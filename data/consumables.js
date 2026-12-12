const consumables = [
    {
        HealthPotion: {
            name: 'Health Potion',
            desc: 'Heals <cg>25</cg> HP',
            tags: ['potion'],
            use: () => {
                player.damage(-25)
            },
            priceMult: 0.5
        },
        DamagePotion: {
            name: 'Damage Potion',
            desc: 'Gives <b>Strength</b> for 10 seconds.',
            tags: ['potion'],
            use: () => {
                player.applyStatusEffect('strength',500,'add')
            },
        },
        Potato: {
            name: 'Potato',
            desc: 'Heals <cg>20</cg> HP',
            tags: ['food'],
            use: () => {
                player.damage(-20)
            },
            priceMult: 0.25
        },
        Bomb: {
            name: 'Bomb',
            desc: 'Throws a explosive projectile towards your cursor, dealing <cg>10x</cg> your projectile damage.',
            tags: ['misc'],
            use: () => {
                const angle = Math.atan2(player.centerPos[1] - e.relCursorPos[1], player.centerPos[0] - e.relCursorPos[0])
                const proj = createProjectile(
                    1,
                    [...player.centerPos],
                    angle,
                    {
                        speed: 10,
                        speedDiv: 1.025,
                        explosionSize: 100,
                        damage: player.stats.bullet.damage * 10,
                        size: 10,
                        range: 100,
                        bounces: Infinity,

                        tick: (proj) => {
                            if(e.gameUpdates % 3 === 0) {
                                createParticle(
                                    0, 
                                    [...proj.pos],
                                    3,
                                    1.1,
                                    DeBread.randomNum(0, Math.PI * 2, 5),
                                    proj.size / 2,
                                    1.1,
                                    25,
                                    {color: `rgb(255, ${DeBread.randomNum(0, 255)}, 0)`}
                                )
                            }
                        }
                    },
                    elems.enemies,
                    player
                )

                addStyles(proj, {
                    animation: 'none',
                    backgroundColor: 'grey'    
                })
                proj.style.animation = 'none'

            },
        },
        Bricke: {
            name: 'Brick',
            desc: 'Fires a brick projectile towards your cursor dealing <cg>20x</cg> your projectile damage.',
            tags: ['misc'],
            use: () => {
                const angle = Math.atan2(player.centerPos[1] - e.relCursorPos[1], player.centerPos[0] - e.relCursorPos[0])
                const proj = createProjectile(
                    0,
                    [...player.centerPos],
                    angle,
                    {
                        speed: 15,
                        damage: player.stats.bullet.damage * 10,
                        size: 8,
                    },
                    elems.enemies,
                    player
                )

                addStyles(proj, {
                    background: 'none',
                    backgroundColor: 'white',
                    scale: '1.25 1'
                })
            },
        },
        Mag: {
            name: 'Mag',
            desc: 'Reloads your weapon.',
            tags: ['misc'],
            use: () => {
                player.stats.ammo.current = player.stats.ammo.max
                DeBread.playSound('audio/reload-long-end.mp3')
                updateUI()
            },
        },
        CandySack: {
            name: 'Candy Sack',
            desc: 'Spawns 5-7 random <cc>Candies</cc>.',
            tags: ['food'],
            use: () => {
                for(let i = 0; i < DeBread.randomNum(5,7); i++) {
                    spawnCandy([...player.centerPos])
                }
            },
        },
        immunoblocker: {
            name: 'Weak Immunoblocker',
            desc: '<cg>-40</cg> CCM',
            tags: ['misc'],
            use: () => {
                player.getCcm(-40)
            },

            requirement: () => {
                return player.powerItem?.usesCcm
            }
        }
    },
    {
        TheFool: {
            name: '0 - The Fool',
            
            desc: () => {
                return `Triggers the effect of the last used consumable. (Excluding The Fool)<br><i>${player.lastUsedConsumable?.name ?? 'None'}</i>`
            },
            tags: ['card','tarot'],
            use: () => {
                if(player.lastUsedConsumable) {
                    player.lastUsedConsumable.use()
                }
            },
            ignoreLastUsed: true,

            requirement: () => {
                return Boolean(player.lastUsedConsumable)
            }
        },
        TheEmperor: {
            name: 'IV - The Emperor',
            desc: `
                Spawns a random floor item with <cg>+10</cg> luck.
                `,
            tags: ['card','tarot'],
            use: () => {
                const randomItem = getRandomItem(10)
                createFloorItem([...player.centerPos],randomItem.key,randomItem.data)
            },
        },
        TheHermit: {
            name: 'IX - The Hermit',
            desc: 'Spawns 2-5 random coins on each enemy.',
            tags: ['card','tarot'],
            use: () => {
                elems.enemies.forEach(enemy => {
                    for(let i = 0; i < DeBread.randomNum(2,5); i++) {
                        pickups.coin(getWeightedChance([100,50,20,5,1]),[...enemy.data.centerPos],DeBread.randomNum(1,5,5))
                    }
                })
            },
            priceMult: 1.5
        },
        WheelofFortune: {
            name: 'X - Wheel of Fortune',
            desc: `
                1 in 2 chance to spawn double current money, otherwise, lose all money.<br>
            `,
            tags: ['card','tarot'],
            canUseInShop: true,
            use: () => {
                if(DeBread.randomNum(0,1) === 0) {
                    player.getMoney(player.money)
                } else {
                    player.getMoney(-player.money)
                }
            },
        },
        AdvancedHealthPotion: {
            name: 'Advanced Health Potion',
            desc: 'Heals <cg>50</cg> HP',
            tags: ['potion'],
            use: () => {
                player.damage(-50)
            }
        },
        AdvancedDamagePotion: {
            name: 'Advanced Damage Potion',
            desc: 'Gives <b>Strength</b> for 20 seconds.',
            tags: ['potion'],
            use: () => {
                player.applyStatusEffect('strength',1000,'add')
            },
        },
        FuckedUpTidePod: {
            name: 'Fucked Up Tide Pod',
            tags: ['food'],
            desc: 'Freezes all enemies for 1 second, then take <cb>50</cb> damage.',
            use: () => {
                player.applyStatusEffect('tidepod',50,'add')
            }
        },

        immunoblocker: {
            name: 'Immunoblocker',
            desc: '<cg>-70</cg> CCM',
            tags: ['misc'],
            use: () => {
                player.getCcm(-70)
            },

            requirement: () => {
                return player.powerItem?.usesCcm
            }
        }
    },
    {
        TheEmpress: {
            name: 'III - The Empress',
            desc: `
                Radiates all enemies.<br>
                Gain <cg>2</cg> stat ups for each enemy radiated.
                `,
            tags: ['card','tarot'],
            use: () => {
                elems.enemies.forEach(enemy => {
                    enemy.data.radiate()
                    player.statUp()
                })
            },

            useRequirement: () => {
                return elems.enemies.length > 0
            }
        },
        TheHangedMan: {
            name: 'XII - The Hanged Man',
            desc: `
                Deals <cg>500%</cg> of your damage to a random enemy.
                `,
            tags: ['card','tarot'],
            use: () => {
                if(elems.enemies.length > 0) {
                    elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)].data.damage(player.stats.bullet.damage * 5)
                }
            },

            useRequirement: () => {
                return elems.enemies.length > 0
            }
        },
        Death: {
            name: 'XIII - Death',
            desc: `
                Deals <cg>200%</cg> of your damage to every enemy.
                `,
            tags: ['card','tarot'],
            use: () => {
                for(enemy of elems.enemies) {
                    enemy.data.damage(player.stats.bullet.damage * 2)
                }
            },

            useRequirement: () => {
                return elems.enemies.length > 0
            }
        },
        TheTower: {
            name: 'XVI - The Tower',
            desc: `
                Strikes lightning on the player, dealing <cb>100</cb> damage and appling <b>Statically Charged</b> for 1 minute.
                `,
            tags: ['card','tarot'],
            use: () => {
                let pos = [...player.centerPos]
                player.applyStatusEffect('staticallyCharged',50*60,'add')

                damage = player.damage(100)
                const popup = createPopupText(formatNumber(DeBread.round(damage)), [...player.centerPos])
                popup.style.color = 'aqua'
                doge('area').append(popup)

                DeBread.easeShake(doge('area'),10,5,0.2)

                const lightning = document.createElement('div')
                lightning.classList.add('entity')
                lightning.backgroundPos = 0
                let randomYOffset = DeBread.randomNum(0,128)
                addStyles(lightning, {
                    width: '32px',
                    height: '2048px',
                    position: 'absolute',
                    translate: '-50% 0',
                    left: pos[0]+'px',
                    top: pos[1]-2048+'px',
                    backgroundImage: 'url(graphics/lightning.png)',
                    backgroundSize: '160px 128px',
                    backgroundPosition: `0 ${randomYOffset}px`,
                    scale: `${[-1,1][DeBread.randomNum(0,1)]} 1`,
                    filter: 'drop-shadow(0px 0px 5px rgba(0,255,255,0.5))',
                })

                lightning.tick = () => {
                    if(e.gameUpdates % 2 === 0) {
                        lightning.style.backgroundPosition = `-${lightning.backgroundPos*32}px ${randomYOffset}px`
                        lightning.backgroundPos++
    
                        if(lightning.backgroundPos > 4) {
                            lightning.remove()
                        }
                    }
                }

                doge('area').append(lightning)
            },
        },
        TheSun: {
            name: 'XIX - The Sun',
            desc: `
                Sets every enemy on fire.
                `,
            tags: ['card','tarot'],
            use: () => {
                for(enemy of elems.enemies) {
                    enemy.data.onFire = true
                }
            },

            useRequirement: () => {
                return elems.enemies.length > 0
            }
        },
        QueenofSpades: {
            name: 'Queen of Spades',
            desc: 'Restocks the shop with random <b>Items</b>.',
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                if(player.inPortal) {
                    createShopItems(undefined, 0)
                }
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        QueenofHearts: {
            name: 'Queen of Hearts',
            desc: 'Restocks the shop with random <b>Power Items</b>.',
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                if(player.inPortal) {
                    createShopItems(undefined, 1)
                }
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        QueenofClubs: {
            name: 'Queen of Clubs',
            desc: 'Restocks the shop with random <b>Elixirs</b>.',
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                if(player.inPortal) {
                    createShopItems(undefined, 2)
                }
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        QueenofDiamonds: {
            name: 'Queen of Diamonds',
            desc: 'Restocks the shop with random <b>Consumables</b>.',
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                if(player.inPortal) {
                    createShopItems(undefined, 3)
                }
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        KingofHearts: { 
            name: 'King of Hearts',
            desc: 'Gives HP equal to <cg>25%</cg> the combined HP of all enemies.',
            tags: ['card'],
            use: () => {
                if(elems.enemies.length > 1) {
                    let totalHP = 0
                    elems.enemies.forEach(enemy => {
                        totalHP += enemy.data.health
                    })

                    player.damage(-totalHP/10)
                }
            }
        },
        EnhancedHealthPotion: {
            name: 'Enhanced Health Potion',
            desc: 'Heals <cg>100%</cg> HP',
            tags: ['potion'],
            use: () => {
                player.damage(-player.stats.player.maxHealth)
            }
        },
        EnhancedDamagePotion: {
            name: 'Enhanced Damage Potion',
            desc: 'Gives <b>Strength</b> for 30 seconds.',
            tags: ['potion'],
            use: () => {
                player.applyStatusEffect('strength',1500,'add')
            },
        },
        TidePod: {
            name: 'Tide Pod',
            tags: ['food'],
            desc: 'Freezes all enemies for 10 seconds, then take <cb>50</cb> damage.',
            use: () => {
                player.applyStatusEffect('tidepod',500,'add')
            }
        },
        LavaLampWater: {
            name: 'Lava Lamp Water',
            tags: ['food'],
            desc: `
                <cb>-25</cb> HP<br>
                Spawns a large poison field on the player dealing <cg>20x</cg> your projectile damage over 250 ticks.
            `,
            use: () => {
                player.damage(25)
                createPoisonField(
                    [...player.centerPos],
                    200,
                    player.stats.bullet.damage * 2,
                    10,
                    25,
                    elems.enemies,
                    [235, 146, 52]
                )
            }
        },
        Astrophagee: {
            name: 'Astrophage',
            desc: `
                <em style="color: grey;">For 10 seconds:</em><br>
                <cg>+10</cg> Weapon contact damage
            `,
            tags: ['misc'],
            use: () => {
                player.applyStatusEffect('astrophage',500,'add')
            }
        },
        DadsDiarrheaPills: {
            name: 'Dad\'s Diarrhea Pills',
            desc: `
                Creates several, large poison fields.
            `,
            tags: ['food'],
            use: () => {
                for(let i = 0; i < 10; i++) {
                    createTimeout(() => {
                        const proj = createProjectile(
                            1,
                            [...player.centerPos],
                            DeBread.randomNum(0,Math.PI*2,10),
                            {
                                speed: DeBread.randomNum(7,15),
                                speedDiv: DeBread.randomNum(1.1,1.15,5),
                                damage: player.stats.bullet.damage,
                                size: 10,
                                range: DeBread.randomNum(25,50,5),
                                poisonFieldChance: 100,
                                poisonFieldSize: DeBread.randomNum(50,100),
                                poisonFieldDmgPercent: 100,
                                poisonFieldTicks: DeBread.randomNum(10,20),
                                poisonFieldColor: [66, 47, 27],

                                // split: DeBread.randomNum(2,3),
                                // splits: DeBread.randomNum(0,1)
                            },
                            elems.enemies,
                            player
                        )
                        proj.style.backgroundColor = 'rgb(66,47,27)'
                    }, i * 2)
                }
                DeBread.playSound('audio/splat.mp3',0.75,false)
            }
        },
        immunoblocker: {
            name: 'Strong Immunoblocker',
            desc: '<cg>-100</cg> CCM',
            tags: ['misc'],
            use: () => {
                player.getCcm(-100)
            },

            requirement: () => {
                return player.powerItem?.usesCcm
            }
        }
    },
    {
        TheHighPriestess: {
            name: 'II - The High Priestess',
            desc: `
                Deals damage to the enemy with the highest HP, equal to the health of all other enemies combined.
            `,
            tags: ['card','tarot'],
            use: () => {
                if(elems.enemies.length > 1) {
                    let highestHP = 0
                    let highestHPEnemy = undefined
                    let totalHP = 0
                    elems.enemies.forEach(enemy => {
                        totalHP += enemy.data.health
    
                        if(enemy.data.health > highestHP) {
                            highestHP = enemy.data.health
                            highestHPEnemy = enemy
                        }
                    })
    
                    const damage = highestHPEnemy.data.damage(totalHP - highestHPEnemy.data.health)
                    const popup = createPopupText(formatNumber(damage), [...highestHPEnemy.data.centerPos])
                    popup.style.color = 'red'
                    doge('area').append(popup)
                }
            },
        },
        Justice: {
            name: 'VII - Justice',
            desc: `
                Kills all enemies in the area<br>
                Lose <cp>$1</cp> for every 10HP taken from enemies.
                `,
            tags: ['card','tarot'],
            use: () => {
                let totalHP = 0
                elems.enemies.forEach(enemy => {
                    if(enemy.data.health < 1000000) {
                        totalHP += enemy.data.health
                        enemy.data.kill()
                    }
                })

                player.getMoney(-DeBread.round(totalHP / 10))
            },
        },
        Strength: {
            name: 'XI - Strength',
            desc: `
                Gives <b>Strength</b> and <b>Buff</b> for 15 seconds.
                `,
            tags: ['card','tarot'],
            use: () => {
                player.applyStatusEffect('strength',750,'add')
                player.applyStatusEffect('buff',750,'add')
            },
        },
        // ReverseTheFool: {
        //     name: '0 - The Fool?',
        //     desc: '<cg>-3</cg> Wave',

        //     tags: ['card','tarot'],
        //     use: () => {
        //         if(!player.inPortal) {
        //             doge('area').querySelectorAll('.portal').forEach(portal => {portal.remove()})
        //             player.wave -= 3
        //         }
        //     },
        // },
        ReverseTheEmperor: {
            name: 'IV - The Emperor?',
            desc: `
                Removes all items from the player.<br>
                Spawns 1-2 floor items for each item lost with <cg>10</cg> luck.<br>
                Floor items dropped take <cg>4x</cg> as long to despawn.
            `,
            tags: ['card','tarot','reverseTarot'],
            use: () => {
                const playerBefore = player

                player = createPlayer()
                player.wave = playerBefore.wave
                player.lastWaveDate = playerBefore.lastWaveDate
                player.gameOverStats = playerBefore.gameOverStats
                player.powerItem = playerBefore.powerItem
                player.health = playerBefore.health
                player.power = playerBefore.power
                player.pos = [...playerBefore.pos]
                player.elem.data = player

                player.events = playerBefore.events

                renderStats()

                characters[saveData.selectedCharacter].applyStats?.()
                characters[saveData.selectedCharacter].weapon.apply()

                for(let i = 0; i < playerBefore.itemsBought.length; i++) {
                    for(let x = 0; x < DeBread.randomNum(1,2); x++) {
                        const randomItem = getRandomItem(10)
                        createFloorItem(
                            [...playerBefore.pos],
                            randomItem.key,
                            randomItem.data,
                            1000
                        )
                    }
                }
                updateUI()
            },
        },
        ReverseTheHermit: {
            name: 'IX - The Hermit?',
            desc: `
                Makes all current items in the shop <cg>free</cg>.<br>
                Take <cb>100</cb> damage.
            `,
            tags: ['card','tarot','reverseTarot'],
            canUseInShop: true,
            use: () => {
                let items = []
                doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                    const item = elem.data
                    item.cost = 0
                    items.push(item)
                })

                createShopItems(items)

                player.damage(100,true)
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        ReverseTheTower: {
            name: 'XVI - The Tower?',
            desc: `
                Spawns <b>20</b> explosive, homing projectiles randomly in the area, dealing <cg>25x</cg> your projectile damage.<br><i style="color: grey;">These projectiles can damage the player</i>
            `,
            tags: ['card','tarot','reverseTarot'],
            use: () => {
                for(let i = 0; i < 20; i++) {
                    createTimeout(() => {
                        const proj = createProjectile(
                            1,
                            [DeBread.randomNum(0,doge('area').offsetWidth),DeBread.randomNum(0,doge('area').offsetHeight)],
                            DeBread.randomNum(0,Math.PI*2),
                            {
                                speed: 10,
                                speedDiv: 1.02,
                                explosionSize: 100,
                                damage: player.stats.bullet.damage * 25,
                                size: 10,
                                range: 100,
                                bounces: Infinity,
                                damageInterval: 100,
                                magnetStrength: 1,
        
                                tick: (proj) => {
                                    if(e.gameUpdates % 3 === 0) {
                                        createParticle(
                                            0, 
                                            [...proj.pos],
                                            3,
                                            1.1,
                                            DeBread.randomNum(0, Math.PI * 2, 5),
                                            proj.size / 2,
                                            1.1,
                                            25,
                                            {color: `rgb(255, ${DeBread.randomNum(0, 255)}, 0)`}
                                        )
                                    }
                                }
                            },
                            [...elems.enemies],
                        )
        
                        addStyles(proj, {
                            animation: 'none',
                            backgroundColor: 'grey'    
                        })
                        proj.style.animation = 'none'
                    }, i * 5)
                }
            },
        },
        ReverseTheSun: {
            name: 'XIX - The Sun?',
            desc: `
                Spawns an explosion on every enemy, dealing <cg>250%</cg> of your damage.
            `,
            tags: ['card','tarot','reverseTarot'],
            use: () => {
                elems.enemies.forEach(enemy => {
                    createExplosion(
                        [...enemy.data.centerPos],
                        100,
                        player.stats.bullet.damage * 2.5,
                        10,
                        true
                    )
                })
            },
        },
        TwoofSpades: {
            name: 'Two of Spades',
            desc: `
                Doubles all items in the shop.
            `,
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                const upgrades = []
                doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                    upgrades.push(elem.data)
                    upgrades.push(elem.data)

                })
                createShopItems(upgrades)
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        TwoofDiamonds: {
            name: 'Two of Diamonds',
            desc: `
                Doubles all pickups.
            `,
            tags: ['card'],
            use: () => {
                for(const key in elems.pickups) {
                    const pickup = elems.pickups[key]
                    createPickup(
                        [
                            pickup.data.pos[0]+DeBread.randomNum(-1,1,10),
                            pickup.data.pos[1]+DeBread.randomNum(-1,1,10)
                        ],
                        pickup.data
                    )
                }
            }
        },
        AceofSpades: {
            name: 'Ace of Spades',
            desc: `
                Spawns a projectile mimicing player projectile attributes on top of every enemy.
                `,
            tags: ['card'],
            use: () => {
                elems.enemies.forEach(enemy => {
                    const projData = {...player.stats.bullet}
                    projData.speed = 0
                    createProjectile(
                        0,
                        [...enemy.data.centerPos],
                        DeBread.randomNum(0,Math.PI*2,5),
                        projData,
                        elems.enemies,
                        player
                    )
                })
            },
        },
        AceofHearts: {
            name: 'Ace of Hearts',
            desc: `
                Averages the health of all enemies.
            `,
            tags: ['card'],
            use: () => {
                let totalHealth = 0

                elems.enemies.forEach(enemy => {
                    totalHealth += enemy.data.health
                })

                elems.enemies.forEach(enemy => {
                    enemy.data.maxHealth = totalHealth/elems.enemies.length
                    enemy.data.health = enemy.data.maxHealth
                })
            },
        },
        AceofClubs: {
            name: 'Ace of Clubs',
            desc: `
                Parries all projectiles.
            `,
            tags: ['card'],
            use: () => {
                let projectileHit = false
                doge('area').querySelectorAll('.projectile').forEach(projectile => {
                    if(!projectile.cannotBeParried) {
                        if(projectile.origin === player) {
                            if(elems.enemies.length > 0) {
                                player.getPower(1)
                                player.damage(-1)
                            }
                        } else {
                            player.damage(-player.stats.player.parryHeal)
                            player.getPower(5)
                        }

                        if(projectile.isParried) {
                            getStyle(styles.counterParry)
                        } else if(projectile.origin === player) {
                            getStyle(styles.projectileBoost)
                        } else {
                            getStyle(styles.parry)
                        }

                        
                        projectile.angle = Math.atan2(projectile.pos[1] - e.relCursorPos[1], projectile.pos[0] - e.relCursorPos[0])
                        projectile.speed += 10
                        projectile.data.explosionSize = 100
                        projectile.damage += player.stats.melee.damage
                        projectile.targetList = elems.enemies
                        projectile.isParried = true
                        
                        if(player.stats.player.parryHoming) {
                            if(projectile.data.magnetStrength) {
                                projectile.data.magnetStrength += player.stats.player.parryHoming
                            } else {
                                projectile.data.magnetStrength = player.stats.player.parryHoming
                            }
                        }
                        
                        projectileHit = true
                        projectile.onParry(projectile)

                        const parryEffect = document.createElement('div')
                        addStyles(parryEffect, {
                            position: 'absolute',
                            left: projectile.pos[0]+'px',
                            top: projectile.pos[1]+'px',
                            borderRadius: '50%',
                            backgroundColor: 'rgb(255,255,255,0.5)',
                            width: '10px',
                            height: '10px',
                            translate: '-50% -50%',
                            zIndex: '0',
                            animation: 'parryEffect 250ms ease-out 1 forwards',
                        })

                        doge('area').append(parryEffect)
                        DeBread.playSound('audio/parry.mp3')

                        setTimeout(() => {
                            parryEffect.remove()
                        }, 250);

                        if(saveData.selectedChallenges.includes('skillsUSA')) {
                            const compliments = [
                                'Good job!',
                                'Nice one!',
                                'Good timing!',
                                'Wow!',
                                'I\'m proud of you!',
                                'Look at you go!',
                                'Oh my!',
                                'Your\'re awesome!'
                            ]
                            area.createNotice(compliments[DeBread.randomNum(0,compliments.length-1)])
                        }

                        getAchievement('Stylish')

                        if(projectile.origin === player) {
                            getAchievement('Intentional_Game_Design')
                        }
                    }
                })
            },
        },
        AceofDiamonds: {
            name: 'Ace of Diamonds',
            desc: `
                Gives money equal to the combined HP of all enemies.
            `,
            tags: ['card'],
            use: () => {
                let totalHealth = 0

                elems.enemies.forEach(enemy => {
                    totalHealth += enemy.data.health
                })

                player.getMoney(DeBread.round(totalHealth/2))
            }
        },
        QueenofUnknown: {
            name: 'Queen of ???',
            desc: 'Restocks the shop with 3 <b>error</b> items.',
            tags: ['card'],
            canUseInShop: true,
            use: () => {
                if(player.inPortal) {
                    createShopItems(
                        [
                            {
                                data: upgrades[6].error,
                                rarity: 6,
                                type: 0,
                                id: 'error',
                                cost: DeBread.randomNum(0,100,10),
                            },
                            {
                                data: upgrades[6].error,
                                rarity: 6,
                                type: 0,
                                id: 'error',
                                cost: DeBread.randomNum(0,100,10),
                            },
                            {
                                data: upgrades[6].error,
                                rarity: 6,
                                type: 0,
                                id: 'error',
                                cost: DeBread.randomNum(0,100,10),
                            }
                        ]
                    )

                    DeBread.playSound('audio/noise.mp3')

                    addStyles(doge('gameShopUpgrades'),{
                        background: 'url(graphics/enemies/tutorialist/tutorialistBar.gif)',
                        backgroundSize: 'cover',
                        filter: 'brightness(10)'
                    })

                    setTimeout(() => {
                        addStyles(doge('gameShopUpgrades'),{
                            background: 'unset',
                            backgroundSize: 'unset',
                            filter: 'unset'
                        })
                    }, 100);

                    doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                        addStyles(elem, {
                            animation: 'none',
                            scale: `${DeBread.randomNum(0.5,1.5,10)} ${DeBread.randomNum(0.5,1.5,10)}`,
                            translate: `${DeBread.randomNum(-25,25)}px ${DeBread.randomNum(-25,25)}px`,
                            transform: `skewX(${DeBread.randomNum(-10,10)}deg)`,
                            rotate: `${DeBread.randomNum(0,360)}deg`,
                            background: 'url(graphics/enemies/tutorialist/tutorialistBar.gif)',
                            backgroundSize: 'cover',
                        })
                    })
                }
            },

            useRequirement: () => {
                return player.inPortal
            }
        },
        ReverseCard: {
            name: 'Reverse Card',
            desc: `
                Gives <b>Scary</b> for 10 seconds.
            `,
            tags: ['card'],
            use: () => {
                player.applyStatusEffect('scary',500,'add')
            },
        },
        EnrichedHealthPotion: {
            name: 'Enriched Health Potion',
            desc: `
                <cg>+25</cg> Max HP<br>
                Heals <cg>100%</cg> HP
            `,
            tags: ['potion'],
            use: () => {
                modifyStat(['player','maxHealth'],'+=25')
                player.damage(-player.stats.player.maxHealth)
            }
        },
        EnrichedDamagePotion: {
            name: 'Enriched Damage Potion',
            desc: `
                <cg>+5</cg> Projectile damage<br>
                Gives <b>Strength</b> for 30 seconds.
            `,
            tags: ['potion'],
            use: () => {
                modifyStat(['bullet','damage'],'+=5')
                player.applyStatusEffect('strength',1500,'add')
            },
        },
        Pringle: {
            name: 'Pringle',
            desc: `
                Heals player to max HP.<br>
                Gives <cg>1</cg> stat up.
            `,
            tags: ['food'],
            use: () => {
                player.damage(-player.stats.player.maxHealth)

                const randomStats = [
                    ['player','speed','+=0.1'],
                    ['player','maxHealth','+=10'],
                    ['player','maxPower','+=1'],
                    ['shop','luck','+=0.5'],
                    ['shop','rerolls','+=1'],
                    ['bullet','damage','+=1'],
                    ['bullet','shotCooldown','*=0.95'],
                    ['bullet','range','+=5'],
                    ['bullet','critChance','+=5'],
                    ['bullet','bounces','+=1'],
                    ['melee','damage','+=2'],
                    ['melee','cooldown','*=0.95'],
                    ['ammo','max','+=1'],
                    ['ammo','reloadSpeed','*=0.95'],
                ]

                const randomStat = randomStats[DeBread.randomNum(0,randomStats.length-1)]
                modifyStat([randomStat[0],randomStat[1]], randomStat[2])
                createNotification('Stat up!',`${randomStat[0]}.${randomStat[1]}`)
            }
        },
        // FearPotion: {
        //     name: 'Fear Potion',
        //     desc: `
        //         Gives <b>Scary</b> for 10 seconds.
        //     `,
        //     tags: ['potion'],
        //     use: () => {
        //         player.applyStatusEffect('scary',500,'add')
        //     },
        // },
        StickofButter: {
            name: 'Stick of Butter',
            desc: `
                <em style="color:grey;">For 10 seconds</em><br>
                <cb>-90%</cb> Friction<br>
                Create a trail of poison fields, mimicing player projectile attributes.
            `,
            tags: ['food'],
            use: () => {
                player.applyStatusEffect('buttery',500,'add')
            }
        },
        Perc30: {
            name: 'PERC 30!',
            desc: `
                <em style="color: grey;">For 10 seconds:</em><br>
                <cg>+5</cg> Speed<br>
                <cg>-75%</cg> Melee cooldown<br>
                <cg>+100</cg> Melee damage<br>
                <cg>+50</cg> Melee size
            `,
            tags: ['food'],
            use: () => {
                player.applyStatusEffect('perc30',500,'add')
            }
        },
        Heroine: {
            name: 'Heroin',
            desc: `
                <em style="color: grey;">For 10 seconds:</em><br>
                <cg>+5</cg> Speed<br>
                <cg>+5</cg> Projectile damage multipler<br>
                <cg>+50%</cg> Reload speed<br>
                <cg>-50%</cg> Shot cooldown<br>
                Then take <cb>100</cb> damage.
            `,
            tags: ['food'],
            use: () => {
                player.applyStatusEffect('heroin',500,'add')
            }
        }
    },
    {
        ErrorPotion: {
            name: '${type} of ? <cg>${value}</cg>:""',
            desc: '? ?? /<br>Yep that\'s code rot',
            tags: ['card','tarot','potion'],
            use: () => {
                const effects = [
                    () => {
                        elems.enemies.forEach(enemy => {
                            if(!enemy.data.data.boss) {
                                spawnEnemy(enemy.data.pos,enemies.guy,1,0)
                                enemy.data.kill(undefined, true)
                            }
                        })
                    },
                    () => {
                        elems.enemies.forEach(enemy => {
                            addStyles(enemy, {
                                width: '20px',
                                height: '20px'
                            })
                        })
                    },
                    () => {
                        elems.enemies.forEach(enemy => {
                            enemy.data.radiate()
                        })
                    },
                    () => {
                        elems.enemies.forEach(enemy => {
                            const randomItem = getRandomItem()
                            createFloorItem([...enemy.data.centerPos],randomItem.key,randomItem.data)
                        })
                    },
                    () => {
                        elems.enemies.forEach(enemy => {
                            for(let i = 0; i < DeBread.randomNum(3,7); i++) {
                                pickups.coin(getWeightedChance([0,10,5,2,1]),[...enemy.data.centerPos],DeBread.randomNum(1,5,5))
                            }
                        })
                    },
                    () => {
                        pickups.coin(0,[...player.centerPos],DeBread.randomNum(0,5,5))
                    }
                ]

                effects[DeBread.randomNum(0,effects.length-1)]()
            },
            priceMult: 0.5 
        },
    },
    {
        Poop: {
            name: 'Poop',
            desc: 'Instantly kills the player.',
            tags: ['food'],

            use: () => {
                const beforeGamemode = saveData.gameSettings.gamemode
                saveData.gameSettings.gamemode = 0
                player.damage(Infinity)
                player.damage(Infinity, undefined, undefined, undefined, true)
                saveData.gameSettings.gamemode = beforeGamemode

                DeBread.playSound('audio/splat.mp3',0.75,false)
            }
        }
    }
]
let pingas = ''
for(const rarity in consumables) {
    for(const item in consumables[rarity]) {
        consumables[rarity][item].key = item

        pingas += consumables[rarity][item].name + '\n'
    }
}