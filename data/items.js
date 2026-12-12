function renderStats() {
    doge('gameStatsContainer').innerHTML = ''
    for(const key in player.stats) {
        const statSection = document.createElement('div')
        statSection.classList.add('gameStatContainer')
        statSection.innerHTML = `<span class="gameStatSectionName">${key.toUpperCase()}</span>`
        for(const stat in player.stats[key]) {
            if(player.visibleStats.includes(`${key}-${stat}`) || saveData.settings.debug) {
                const elem = document.createElement('div')
                elem.innerHTML = `
                    <span class="gameStatName">${stat}:</span>
                    <span id="${key}-${stat}">${DeBread.round(player.stats[key][stat],2)}</span>
                    <span class="gameStatChange" id="${key}-${stat}Change"></span>
                `
                statSection.append(elem)
            }
        }

        if(statSection.children.length > 1) {
            doge('gameStatsContainer').append(statSection)
        }
    }

    if(saveData.settings.debug) {
        addStyles(doge('gameStatsContainer'), {
            opacity: '0.25',
            fontSize: '0.25em'
        })
    } else {
        addStyles(doge('gameStatsContainer'), {
            opacity: '1',
            fontSize: '0.75em'
        })
    }
}

function fixStats() {
    //Ammo
    player.stats.ammo.max = DeBread.round(player.stats.ammo.max)
    if(player.stats.ammo.current > player.stats.ammo.max) {
        player.stats.ammo.current = player.stats.ammo.max
    }

    if(characters[saveData.selectedCharacter].weapon === weaponPresets.none) {
        player.stats.ammo.max = 0
    }

    player.stats.bullet.multishot = Math.max(DeBread.round(player.stats.bullet.multishot),1)

    player.stats.bullet.speed = Math.min(player.stats.bullet.speed, 25)
}

function modifyStat(stat, modifier) {
    const startingValue = player.stats[stat[0]][stat[1]] * (player.stats[stat[0]][stat[1]+"Mult"] ?? 1)
    eval('player.stats[stat[0]][stat[1]]' + modifier)
    
    fixStats()
    
    const change = player.stats[stat[0]][stat[1]] * (player.stats[stat[0]][stat[1]+"Mult"] ?? 1) - startingValue
    if(doge(`${stat[0]}-${stat[1]}`)) {
        doge(`${stat[0]}-${stat[1]}`).innerText = DeBread.round(player.stats[stat[0]][stat[1]] * (player.stats[stat[0]][stat[1]+"Mult"] ?? 1),2)
        const changeElem = doge(`${stat[0]}-${stat[1]}Change`)
        
        if(change > 0) {
            changeElem.innerText = `+${DeBread.round(change,2)}`
            changeElem.style.color = 'rgb(100,255,100)'
        } else if(change < 0) {
            changeElem.innerText = DeBread.round(change,2)
            changeElem.style.color = 'rgb(255,100,100)'
        }

        changeElem.style.opacity = 1
        clearTimeout(changeElem.timeout)
        changeElem.timeout = setTimeout(() => {
            changeElem.style.opacity = 0
        }, 2500);
    }

    if(player.stats.player.speed >= 10) {
        getAchievement('Speed_Demon')
    }
}

const upgrades = [
    {
        reinforced_gloves: {
            name: 'Reinforced Gloves',
            desc: `
                <cg>+10%</cg> Reload speed
            `,

            apply: () => {
                modifyStat(['ammo','reloadSpeed'], '*=0.9')
            },

            requirement: () => {
                return player.stats.ammo.max < Infinity && characters[saveData.selectedCharacter].weapon !== weaponPresets.none
            }
        },
        bandage: {
            name: 'Bandage',
            desc: `
                <cg>+25</cg> HP
            `,

            apply: () => {
                player.damage(-25)
            },

            requirement: () => {
                return player.health / player.stats.player.maxHealth < 0.9
            }
        },
        helmet: {
            name: 'Hard Hat',
            desc: `
                <cg>+10</cg> Max HP
            `,

            apply: () => {
                modifyStat(['player','maxHealth'], '+=10')
            }
        },
        running_shoes: {
            name: 'Running Shoes',
            desc: `
                <cg>+0.5</cg> Speed
            `,

            apply: () => {
                modifyStat(['player','speed'], '+=0.5')
                player.stats.player.speedStep *= 1.1
            },

            requirement: () => {
                return player.stats.player.speed < player.stats.player.speedMax
            }
        },
        // magnet: {
        //     name: 'Magnet',
        //     desc: `
        //         <cg>+0.25</cg> Pickup pull strength
        //     `,

        //     apply: () => {
        //         modifyStat(['player','pickupRange'], '+=0.25')
        //     }
        // },
        rock: {
            name: 'Rock',
            desc: `
                <cg>+1</cg> Damage
            `,
            priceMult: 1.25,
            
            apply: () => {
                modifyStat(['bullet', 'damage'], '+=1')
            }
        },
        precision_goggles: {
            name: 'Precision Goggles',
            desc: `
                <cg>+2</cg>% Crit chance
            `,
            
            apply: () => {
                modifyStat(['bullet', 'critChance'], '+=2')
            }
        },
        chalk: {
            name: 'Chalk',
            desc: `
                <cg>+1</cg> Melee Damage
            `,
            
            apply: () => {
                modifyStat(['melee', 'damage'], '+=1')
            }
        },
        hand_wrap: {
            name: 'Hand Wrap',
            desc: `
                <cg>-5%</cg> Melee cooldown
            `,
            
            apply: () => {
                modifyStat(['melee', 'cooldown'], '*=0.95')
            }
        },
        mushroom: {
            name: 'Mushroom',
            desc: `
                Multiplies a random base stat by <strong>1.15</strong>.
            `,
            foodItem: true,
            
            apply: () => {
                const stats = [
                    ['bullet','damage'],
                    ['bullet','speed'],
                    ['bullet','size'],
                    ['bullet','shotCooldown'],
                    ['bullet','range'],
                    ['player','maxHealth'],
                    ['ammo','reloadSpeed'],
                    ['ammo','max'],
                    ['melee','size'],
                    ['melee','damage']
                ]
                const randomStat = stats[DeBread.randomNum(0,stats.length-1)]
                createNotification('Stat increased!',`${randomStat[0]} ${randomStat[1]}`)

                modifyStat(randomStat,'*=1.1')
            }
        },
    },
    {
        heavy_ammo: {
            name: 'Heavy Ammo',
            desc: `
                <cg>+2</cg> Damage<br>
                <cb>-10%</cb> Projectile speed`,
            apply: () => {
                modifyStat(['bullet', 'damage'], '+=3')
                modifyStat(['bullet', 'speed'], '*=0.9')
            },
        },
        light_ammo: {
            name: 'Light Ammo',
            desc: `
                <cg>+0.25</cg> Projectile speed<br>
                <cg>-5%</cg> Shot cooldown<br>
                <cb>-5%</cb> Damage
            `,
            priceMult: 0.8,

            apply: () => {
                modifyStat(['bullet','speed'], '+=0.25')
                modifyStat(['bullet','damage'], '*=0.95')
                modifyStat(['bullet','shotCooldown'], '*=0.95')
            }

        },
        trigger_finger: {
            name: 'Trigger Finger',
            desc: `
                <cg>-10%</cg> Shot cooldown
            `,

            apply: () => {
                modifyStat(['bullet','shotCooldown'], '*=0.9')
            },

            requirement: () => {
                return characters[saveData.selectedCharacter].weapon !== weaponPresets.none
            }
        },
        extended_mag: {
            name: 'Extended Mag',
            desc: `
                <cg>+3</cg> Max ammo<br>
                <cb>-10%</cb> Reload speed
            `,

            apply: () => {
                modifyStat(['ammo','max'], '+=3')
                modifyStat(['ammo','reloadSpeed'], '*=1.1')
            },

            requirement: () => {
                return player.stats.ammo.max < Infinity && characters[saveData.selectedCharacter].weapon !== weaponPresets.none
            }
        },
        medkit: {
            name: 'Medkit',
            desc: `
                <cg>+100%</cg> HP
            `,
            priceMult: 0.75,

            apply: () => {
                player.damage(-player.stats.player.maxHealth)
            },

            requirement: () => {
                return player.health < player.stats.player.maxHealth * 0.75
            }
        },
        four_leaf_clover: {
            name: 'Four-leaf Clover',
            desc: `
                <cg>+1</cg> Luck
            `,

            apply: () => {
                modifyStat(['shop','luck'], '+=1')
            }
        },
        steroids: {
            name: 'Steroids',
            desc: `
                <cg>+7</cg> Melee damage<br>
                <cb>-15%</cb> Max HP
            `,
            priceMult: 1.1,
            
            apply: () => {
                modifyStat(['melee','damage'], '+=7')
                modifyStat(['player','maxHealth'], '*=0.85')
            }
        },
        bouncy_ammo: {
            name: 'Bouncy Ammo',
            desc: `
                <cg>+2</cg> Projectile bounces<br>
                <cg>+0.25</cg> Projectile knockback<br>
                <cb>-20%</cb> Damage<br>
                <cb>-20%</cb> Reload speed<br>
                <em style="color: grey;">Bounces multiply projectile damage by 1.2.</em>
            `,
            priceMult: 1.25,
            
            apply: () => {
                modifyStat(['bullet','bounces'], '+=2')
                modifyStat(['bullet','knockback'], '+=0.25')
                modifyStat(['bullet','damage'], '*=0.8')
                modifyStat(['ammo','reloadSpeed'], '*=1.2')
            }
        },
        scope: {
            name: 'Scope',
            desc: `
                <cg>+10%</cg> Crit damage <br>
                <cg>+5</cg>% Crit chance
            `,

            apply: () => {
                modifyStat(['bullet','critDamageMult'], '*=1.1')
                modifyStat(['bullet','critChance'], '+=10')
            }
        },
        grip: {
            name: 'Grip',
            desc: `
                <cg>+10%</cg> Accuracy<br>
                <cg>-5%</cg> Shot cooldown
            `,
            priceMult: 1.15,

            apply: () => {
                modifyStat(['bullet','accuracy'], '*=0.9')
                modifyStat(['bullet','shotCooldown'], '*=0.95')
            }
        },
        totem: {
            name: 'Totem',
            desc: `
                <cg>+4</cg> Damage <br>
                <cb>+2</cb> Enemy level
            `,

            apply: () => {
                modifyStat(['bullet','damage'], '+=4')
                modifyStat(['enemy','levelIncrease'], '+=2')
            }
        },
        brass_knuckles: {
            name: 'Brass Knuckles',
            desc: `
                <cg>+5</cg> Melee damage
            `,

            apply: () => {
                modifyStat(['melee','damage'], '+=5')
            }
        },
        screw: {
            name: 'Screw',
            desc: `
                Player projectiles gain a +<cg>10%</cg> chance to hit an enemy an additional time<br>
                <cb>-20%</cb> Reload speed
            `,
            priceMult: 1.5,

            apply: () => {
                modifyStat(['bullet','drillChance'], '+=10')
                modifyStat(['ammo','reloadSpeed'], '*=1.2')
            }
        },
        mini_mushroom: {
            name: 'Mini Mushroom',
            desc: `
                <cg>-10%</cg> Size <br>
                <cg>+1</cg> Speed <br>
                <cg>+20%</cg> Reload speed<br>
                <cb>-10%</cb> Max HP
            `,
            priceMult: 0.8,
            foodItem: true,

            apply: () => {
                modifyStat(['player','size'], '*=0.9')
                modifyStat(['player','speed'], '+=1')
                modifyStat(['ammo','reloadSpeed'], '*=0.8')
                modifyStat(['player','maxHealth'], '*=0.9')
            }
        },
        mega_mushroom: {
            name: 'Mega Mushroom',
            desc: `
                <cg>+40</cg> Max HP<br>
                <cg>+1</cg> Contact damage<br>
                <cb>+10</cb> Size <br>
                <cb>-15%</cb> Speed <br>
            `,
            priceMult: 0.8,
            foodItem: true,

            apply: () => {
                modifyStat(['player','maxHealth'], '+=40')
                modifyStat(['player','contactDamage'], '+=1')
                modifyStat(['player','size'], '+=10')
                modifyStat(['player','speed'], '*=0.85')
            }
        },
        speedbag: {
            name: 'Speedbag',
            desc: `
                <cg>-15%</cg> Melee cooldown<br>
            `,

            apply: () => {
                modifyStat(['melee','cooldown'], '*=0.85')
            }
        },
        boxing_gloves: {
            name: 'Boxing Gloves',
            desc: `
                <cg>+10</cg> Melee size<br>
                <cb>-25%</cb> Melee damage
            `,
            unlockable: true,

            apply: () => {
                modifyStat(['melee','size'], '+=10')
                modifyStat(['melee','damage'], '*=0.75')
            }
        },
        feedbacker: {
            name: 'Feedbacker',
            desc: `
                Gain <cg>+10</cg> HP when parrying an enemy projectile.
            `,
            unlockable: true,

            apply: () => {
                modifyStat(['player','parryHeal'], '+=10')
            }
        },
        skates: {
            name: 'Skates',
            desc: `
                <cg>+2</cg> Speed<br>
                <cb>-30%</cb> Friction
            `,
            priceMult: 0.8,

            apply: () => {
                modifyStat(['player','speed'], '+=2')
                modifyStat(['player','speedStep'], '*=0.7')
            },

            requirement: () => {
                return player.stats.player.speed < player.stats.player.speedMax
            }
        },
        shield: {
            name: 'Shield',
            desc: `
                <cg>+15</cg> Melee size<br>
                <cb>+15%</cb> Melee cooldown<br>
                <cb>-5%</cb> Speed
            `,

            apply: () => {
                modifyStat(['melee','size'], '+=15')
                modifyStat(['melee','cooldown'], '*=1.15')
                modifyStat(['player','speed'], '*=0.95')
            }
        },
        thorn_ring: {
            name: 'Thorn Ring',
            desc: `
                <cg>+6.6</cg> Damage<br>
                After firing a projectile, take <cb>+0.5</cb> damage.<br>
                <em style="color:grey;">Does not damage player when at 1HP or less.</em>
            `,

            apply: () => {
                modifyStat(['bullet','damage'], '+=6.6')
                modifyStat(['bullet','thornDamage'], '+=0.5')
            }
        },
        pepto_bismol: {
            name: 'Pepto Bismol',
            desc: `
                Parried projectiles spawn poison fields on impact.
            `,
            priceMult: 0.75,
            unlockable: true,
            foodItem: true,

            apply: () => {
                if(player.stats.player.parryPoisonSize > 0) {
                    modifyStat(['player','parryPoisonSize'], '+=20')
                } else {
                    modifyStat(['player','parryPoisonSize'], '=50')
                }

                modifyStat(['player','parryPoisonTicks'], '+=5')
                modifyStat(['player','parryPoisonDmg'], '+=50')
            }
        },
        extended_barrel: {
            name: 'Extended Barrel',
            desc: `
                <cg>+15</cg> Range<br>
                <cb>-10%</cb> Damage
            `,

            apply: () => {
                modifyStat(['bullet','range'], '+=15')
                modifyStat(['bullet','damage'], '*=0.9')

                const speedDivBefore = player.stats.bullet.speedDiv - 1
                const speedDivAfter = speedDivBefore * 0.95

                modifyStat(['bullet','speedDiv'], `-=${speedDivBefore-speedDivAfter}`)
            }
        },
        bean_bag_rounds: {
            name: 'Bean Bag Rounds',
            desc: `
                <cg>+1</cg> Projectile knockback<br>
                <cb>-10%</cb> Damage
            `,
            priceMult: 0.75,

            apply: () => {
                modifyStat(['bullet','knockback'], '+=1')
                modifyStat(['bullet','damage'], '*=0.9')
            }
        },
        dagger: {
            name: 'Dagger',
            desc: `
                Heal <cg>+5</cg> HP when meleeing an enemy.
            `,
            unlockable: true,

            apply: () => {
                modifyStat(['melee','heal'], '+=5')
            }
        },
        sharp_plug: {
            name: 'Sharp Plug',
            desc: `
                Fills up the <cp>POWER</cp> bar<br>
                Lose <cb>1</cb>HP for each POWER point gained.
            `,

            priceMult: 0.75,
            apply: () => {
                const difference = player.stats.player.maxPower - player.power
                player.getPower(difference)

                player.health -= difference


                DeBread.playSound('audio/hit.mp3')
            },

            requirement: () => {
                return player.power < player.stats.player.maxPower
            }
        },
        store_credit: {
            name: 'Store Credit',
            desc: `
                Gain <cp>+$10</cp> when entering the shop.
            `,

            requirement: () => {
                return player.allowShop
            },

            priceMult: 1.1,
            apply: () => {
                modifyStat(['player','couponBonus'],'+=10')
            },
        },
        coupon: {
            name: 'Coupon',
            desc: `
                <cg>-15%</cg> shop reroll price
            `,

            priceMult: 1.25,

            requirement: () => {
                return player.allowShop
            },

            apply: () => {
                modifyStat(['shop','rerollPrice'],'*=0.85')

                if(player.rerolls === 0) {
                    doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
                }
            },
        },
        bean: {
            name: 'Bean',
            desc: `
                When taking damage, spawn a large poison field that deals <cg>500%</cg> of your damage over 10 ticks. 
            `,
            unlockable: true,

            apply: () => {
                player.events.onDamage.push(() => {
                    createPoisonField(
                        [...player.centerPos],
                        100,
                        player.stats.bullet.damage * 0.5,
                        10,
                        25,
                        elems.enemies,
                        [50, 168, 82]
                    )
                })
            }
        }
    },
    {
        boulder: {
            name: 'Boulder',
            desc: `
                <cg>+10</cg> Damage<br>
                <cb>-20%</cb> Speed<br>
                <cb>+15t</cb> Shot cooldown
            `,

            apply: () => {
                modifyStat(['bullet','damage'], '+=10')
                modifyStat(['player','speed'], '*=0.8')
                modifyStat(['bullet','shotCooldown'], '+=15')
            }
        },
        parasite: {
            name: 'Parasite',
            desc: `
                Heal for <cg>+0.25</cg> HP when an enemy is hit.
            `,
            priceMult: 1.2,

            apply: () => {
                modifyStat(['bullet','heal'], '+=0.25')
            }
        },
        drum_mag: {
            name: 'Drum Mag',
            desc: `
                <cg>+10</cg> Max ammo<br>
                <cb>+50%</cb> Reload speed<br>
                <cb>+25%</cb> Shot cooldown 
            `,

            apply: () => {
                modifyStat(['ammo','max'], '+=10')
                modifyStat(['ammo','reloadSpeed'], '*=1.5')
                modifyStat(['bullet','shotCooldown'], '*=1.25')
            },

            requirement: () => {
                return player.stats.ammo.max < Infinity && characters[saveData.selectedCharacter].weapon !== weaponPresets.none
            }
        },
        drill_ammo: {
            name: 'Drill Ammo',
            desc: `
                Player projectiles hit <cg>+1</cg> additional times when hitting an enemy.<br>
                <cg>+2</cg> Damage<br>
                <cb>-25%</cb> Bullet speed
            `,

            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','drillTicks'], '+=1')
                modifyStat(['bullet','damage'], '+=2')
                modifyStat(['bullet','speed'], '*=0.75')
            }
        },
        magnetic_ammo: {
            name: 'Magnetic Ammo',
            desc: `
                Player projectiles become attracted towards nearby enemies.<br>
                <cb>-20%</cb> Max ammo
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','magnetStrength'], '+=0.2')
                modifyStat(['ammo','max'], '*=0.8')
            }
        },
        goat_head: {
            name: 'Goat Head',
            desc: `
                Reduces max HP to <cb>10</cb>.<br>
                Gain <cg>+0.1</cg> Damage for each health point taken.
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','damage'], `+=(player.stats.player.maxHealth-10)/10`)
                modifyStat(['player','maxHealth'], '=10')
            },

            requirement: () => {
                return player.stats.player.maxHealth > 10
            }
        },
        nuclear_waste: {
            name: 'Nuclear Waste',
            desc: `
                Player projectiles get a <cg>+10%</cg> chance to create a poison field, dealing <cg>+100%</cg> of your damage for <cg>+5</cg> ticks.<br>
                <cg>+5</cg> Poison field size <br>
                <cb>-50%</cb> Max health
            `,

            apply: () => {
                modifyStat(['bullet','poisonFieldChance'], '+=10')
                modifyStat(['bullet','poisonFieldDmgPercent'], '+=100')
                modifyStat(['bullet','poisonFieldTicks'], '+=5')
                if(player.stats.bullet.poisonFieldSize > 0) {
                    modifyStat(['bullet','poisonFieldSize'], '+=10')
                } else {
                    modifyStat(['bullet','poisonFieldSize'], '+=100')
                }
                modifyStat(['player','maxHealth'], '*=0.5')
            }
        },
        static_socks: {
            name: 'Static Socks',
            desc: `
                Every 100 ticks, spawn a electricity field on a random enemy, dealing +<cg>150%</cg> of your damage.
            `,

            apply: () => {
                modifyStat(['player','socksDamage'], '+=1.5')
            }
        },
        grow: {
            name: 'Grow',
            desc: `
                Every tick a player projectile is active, multiply its damage and size by 1.0025 (<cg>+0.0025</cg>)
            `,

            apply: () => {
                modifyStat(['bullet','grow'], '+=0.25')
            }
        },
        stupid_bitch_grip: {
            name: 'Extendo Grip',
            desc: `
                <cg>+20</cg> Melee size<br>
                <cg>+3</cg> Melee damage<br>
                <cb>-10%</cb> Speed
            `,

            apply: () => {
                modifyStat(['melee','size'], '+=20')
                modifyStat(['melee','damage'], '+=3')
                modifyStat(['player','speed'], '*=0.9')
            }
        },
        explosive_vest: {
            name: 'Explosive Vest',
            desc: `
                Getting hit by an enemy has a <cg>+10%</cg> chance to create an explosion, dealing <cg>+100%</cg> of your damage.<br>
                <cb>-20%</cb> Speed<br>
                <em style="color: grey;">Explosion does not damage player.</em>
            `,
            priceMult: 0.8,

            apply: () => {
                modifyStat(['player','explosiveHitChance'], '+=10')
                modifyStat(['player','explosiveHitDamage'], '+=1')

                modifyStat(['player','speed'], '*=0.8')
            }
        },
        knuckleblaster: {
            name: 'Knuckleblaster',
            desc: `
                Meleeing an enemy creates an explosion.<br>
                <cg>+10</cg> Knuckleblaster explosion size<br>
                <cg>+5</cg> Melee knockback<br>
                <cb>+20%</cb> Melee cooldown
            `,
            priceMult: 0.75,
            unlockable: true,

            apply: () => {
                modifyStat(['melee','explosionPower'], '+=15')
                modifyStat(['melee','knockback'], '+=5')
                modifyStat(['melee','cooldown'], '*=1.2')
            }
        },
        reinforced_shield: {
            name: 'Reinforced Shield',
            desc: `
                <cg>+20</cg> Melee size<br>
                <cg>+5</cg> Melee damage<br>
                <cb>-20%</cb> Speed
                `,
                priceMult: 0.9,
                
                apply: () => {
                    modifyStat(['melee','size'], '+=20')
                    modifyStat(['melee','damage'], '+=5')
                    modifyStat(['player','speed'], '*=0.8')
                }
        },
        mysterious_mushroom: {
            name: 'Mysterious Mushroom',
            desc: `
                Multiplies two random base stats by <strong>1.1</strong><br>
                Multiplies one random base stat by <strong>0.75</strong>
            `,
            foodItem: true,
    
            apply: () => {
                const stats = [
                    ['bullet','damage'],
                    ['bullet','speed'],
                    ['bullet','size'],
                    ['bullet','shotCooldown'],
                    ['bullet','range'],
                    ['player','maxHealth'],
                    ['ammo','reloadSpeed'],
                    ['ammo','max'],
                    ['melee','size'],
                    ['melee','damage']
                ]

                const statsChanges = [[],[]]

                for(let i = 0; i < 2; i++) {
                    const randomStat = stats[DeBread.randomNum(0,stats.length-1)]
                    modifyStat(randomStat,'*=1.1')
                    statsChanges[0].push(randomStat)
                }

                const randomStat = stats[DeBread.randomNum(0,stats.length-1)]
                modifyStat(randomStat,'*=0.75')
                statsChanges[1].push(randomStat)

                createNotification('Stats modified!',`Increased: ${statsChanges[0][0][0]}.${statsChanges[0][0][1]}, ${statsChanges[0][1][0]}.${statsChanges[0][1][1]}<br>Decreased: ${statsChanges[1][0][0]}.${statsChanges[1][0][1]}`)
            }
        },
        red_mushroom: {
            name: 'Red Mushroom',
            desc: `
                Multiplies a random damage stat by <cg>1.25</cg><br>
                Multiplies a random cooldown stat by <cb>1.25</cb><br>
            `,
            unlockable: true,
            foodItem: true,
    
            apply: () => {
                const damageStats = [
                    ['bullet','damage'],
                    ['melee','damage'],
                ]
                const randomDamageStat = damageStats[DeBread.randomNum(0,damageStats.length-1)]
                modifyStat(randomDamageStat,'*=1.25')

                const cooldownStats = [
                    ['bullet','shotCooldown'],
                    ['ammo','reloadSpeed'],
                    ['melee','cooldown']
                ]
                const randomCooldownStat = cooldownStats[DeBread.randomNum(0,cooldownStats.length-1)]
                modifyStat(randomCooldownStat,'*=1.25')

                createNotification('Stats increased!',`${randomDamageStat[0]} ${randomDamageStat[1]}, ${randomCooldownStat[0]} ${randomCooldownStat[1]}`)
            }
        },
        blue_mushroom: {
            name: 'Blue Mushroom',
            desc: `
                Multiplies a random cooldown stat by <cg>0.75</cg><br>
                Multiplies a random damage stat by <cb>0.75</cb><br>
            `,
            foodItem: true,
    
            apply: () => {
                const damageStats = [
                    ['bullet','damage'],
                    ['melee','damage'],
                ]
                const randomDamageStat = damageStats[DeBread.randomNum(0,damageStats.length-1)]
                modifyStat(randomDamageStat,'*=0.75')

                const cooldownStats = [
                    ['bullet','shotCooldown'],
                    ['ammo','reloadSpeed'],
                    ['melee','cooldown']
                ]
                const randomCooldownStat = cooldownStats[DeBread.randomNum(0,cooldownStats.length-1)]
                modifyStat(randomCooldownStat,'*=0.75')

                createNotification('Stats decreased!',`${randomDamageStat[0]} ${randomDamageStat[1]}, ${randomCooldownStat[0]} ${randomCooldownStat[1]}`)
            }
        },
        hamsa: {
            name: 'Hamsa',
            desc: `
                Grants homing to parried projectiles<br>
                <cg>+1</cg> Luck
            `,
    
            apply: () => {
                modifyStat(['player','parryHoming'],'+=1')
                modifyStat(['shop','luck'],'+=1')
            }
        },
        credit_card: {
            name: 'Credit Card',
            desc: `
                <cp>+$25</cp> interest cap
            `,

            priceMult: 1.1,
            apply: () => {
                modifyStat(['player','interestCap'],'+=25')
            },
        },
        hot_hands: {
            name: 'Hot Hands',
            desc: `
                Touching an enemy with your weapon deals <cg>+1</cg> damage every tick. 
            `,
            priceMult: 0.75,
    
            apply: () => {
                modifyStat(['player','weaponContactDamage'], '+=1')
            }
        },
        lotus: {
            unlockable: true,
            name: 'Lotus',
            desc: `
                Gain <cg>+20HP</cg> when a wave spawns.
            `,

            apply: () => {
                modifyStat(['player','waveHeal'],'+=20')
            },
        },
        rock_salt: {
            unlockable: true,
            name: 'Rock Salt',
            desc: `
                Hitting an enemy with a projectile slows them down temporarily.
            `,

            apply: () => {
                modifyStat(['bullet','slow'],'+=0.025')
            },
        },
    },
    {
        black_hole: {
            name: 'Black Hole',
            desc: `
                Condenses half the total damage in your magazine into one projectile.<br>
                <cb>+10%</cb> Reload speed<br>
                <cb>-50%</cb> Projectile speed<br>
                <cb>+50%</cb> Shot cooldown<br>
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','damage'], '=(player.stats.bullet.damage*player.stats.ammo.max)/2')
                modifyStat(['ammo','max'], '=1')
                modifyStat(['ammo','reloadSpeed'], '*=1.1')
                modifyStat(['bullet','speed'], '*=0.5')
                modifyStat(['bullet','shotCooldown'], '*=1.5')
            },

            requirement: () => {
                return player.stats.ammo.max < Infinity
            }
        },
        electric_ammo: {
            name: 'Electric Ammo',
            desc: `
                Hit player projectiles deal damage to <cg>+1</cg> other nearby enemies.<br>
                <em style="color: grey;">Arcs deal projectile damage / # of times arced.</em><br>
                <cg>+10</cg> Arc reach<br>
                <cb>-20%</cb> Reload speed<br>
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','electricChainLength'], '+=1')
                modifyStat(['bullet','electricChainReach'], '+=10')
                modifyStat(['ammo','reloadSpeed'], '*=1.2')
            }
        },
        ghost_ammo: {
            name: 'Ghost Ammo',
            desc: `
                Player projectiles can hit up to <cg>+25</cg> additional times when hitting an enemy.<br>
                <cb>-75%</cb> Damage<br>
                <cb>-50%</cb> Damage multiplier<br>
                <cb>-75%</cb> Knockback
            `,
            priceMult: 0.8,

            apply: () => {
                modifyStat(['bullet','drillTicks'], '+=25')
                modifyStat(['bullet','damage'], '*=0.25')
                modifyStat(['bullet','damageMult'],'*=0.5')
                modifyStat(['bullet','knockback'], '*=0.25')
            }
        },
        incendiary_ammo: {
            name: 'Incendiary Ammo',
            desc: `
                Player projectiles have a <cg>+5%</cg> chance to set enemies on fire
            `,
            priceMult: 1,

            apply: () => {
                modifyStat(['bullet','fireyAmmoChance'], '+=5')
            }
        },
        op_hourglass: {
            name: 'OP Hourglass',
            desc: `
                All passive abilities trigger twice as often.<br>
                <em style="color: grey;">Every 100 ticks... --> Every 50 ticks</em>
            `,
            priceMult: 0.6,

            apply: () => {
                modifyStat(['player','passiveAbilityMult'], '*=2')
            }
        },
        rigged_dice: {
            name: 'Rigged Dice',
            desc: `
                Player projectiles gain a random damage multiplier between 1 and 2(<cg>+1</cg>)
            `,
            
            apply: () => {
                modifyStat(['bullet','randDmgMult'], '+=1')
            }
        },
        broken_hourglass: {
            name: 'Broken Hourglass',
            desc: `
                Enemies become <cg>+10%</cg> slower.
            `,
            
            apply: () => {
                modifyStat(['enemy','speedMult'], '*=0.9')
            }
        },
        golden_mushroom: {
            name: 'Golden Mushroom',
            desc: `
                Multiplies a random base stat by <strong>10x</strong><br>
                Multiplies a random base stat by <strong>0.2x</strong>
            `,
            priceMult: 1.2,
            foodItem: true,
            
            apply: () => {
                const stats = [
                    ['bullet','damage'],
                    ['bullet','speed'],
                    ['bullet','size'],
                    ['bullet','shotCooldown'],
                    ['bullet','range'],
                    ['player','maxHealth'],
                    ['ammo','reloadSpeed'],
                    ['ammo','max'],
                    ['melee','size'],
                    ['melee','damage']
                ]

                modifyStat(stats[DeBread.randomNum(0,stats.length-1)],'*=10')
                modifyStat(stats[DeBread.randomNum(0,stats.length-1)],'*=0.2')
            }
        },
        explosive_ammo: {
            name: 'Explosive Ammo',
            desc: `
                Player projectiles explode when destroyed.<br>
                <cg>+10</cg> Projectile explosion size <br>
                <cg>+5</cg> Damage<br>
                <em style="color: grey;">Explosions can damage player.</em>
            `,
            priceMult: 0.6,
            
            apply: () => {
                if(player.stats.bullet.explosionSize === 0) {
                    modifyStat(['bullet','explosionSize'], '+=110')
                } else {
                    modifyStat(['bullet','explosionSize'], '+=10')
                }
                modifyStat(['bullet','damage'], '+=5')
            }
        },
        golden_ammo: {
            name: 'Golden Ammo',
            desc: `
                Hitting an enemy with a projectile gains a <cg>+2</cg>% chance to spawn a random coin
            `,
            priceMult: 1.5,
            unlockable: true,

            apply: () => {
                modifyStat(['bullet','coinChance'], '+=2')
            }
        },
        radioactive_ammo: {
            name: 'Radioactive Ammo',
            desc: `
                Player projectiles gain a damaging aura, dealing up to <cg>+150%</cg> of your damage every 10 ticks<br>
                <cg>+10</cg> Radiation size<br>
                <cb>-50%</cb> Max HP
            `,
            priceMult: 1.75,

            apply: () => {
                if(player.stats.bullet.radiationSize === 0) {
                    modifyStat(['bullet','radiationSize'], '+=75')
                } else {
                    modifyStat(['bullet','radiationSize'], '+=10')
                }
                modifyStat(['player','maxHealth'], '*=0.5')
            }
        },
        sharp_ammo: {
            name: 'Sharp Ammo',
            desc: `
                Player projectiles gain a <cg>+5</cg>% chance to apply bleeding to enemies and deal <cg>1.5x</cg> damage.
            `,
            priceMult: 2,
    
            apply: () => {
                modifyStat(['bullet','sharpChance'], '+=5')
            }
        },
        spooky_ammo: {
            name: 'Spooky Ammo',
            desc: `
                Bullets gain a <cg>+3</cg>% chance to spawn a random <cc>Candy</cc> when hitting an enemy.
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['bullet','candyChance'],'+=3')
            },

            unlockable: true,
        },
        multishot: {
            name: 'Multi-shot',
            desc: `
                Shoot <cg>+1</cg> more projectiles at a time.
            `,
            priceMult: 1.1,
    
            apply: () => {
                modifyStat(['bullet','multishot'], '+=1')
            }
        },
        third_eye: {
            name: 'Third Eye',
            desc: `
                Every 50 ticks, <cg>+1</cg> projectiles automatically shoot towards the nearest enemy.<br>
                <em style="color: grey;">Does not consume ammo.</em>
            `,
            priceMult: 1.25,

            apply: () => {
                modifyStat(['player','thirdEye'], '+=1')
            }
        },
        shrapnel: {
            name: 'Shrapnel',
            desc: `
                Hitting an enemy with a parried projectile creates <cg>+3</cg> projectiles that mimic player projectile attributes with <cb>50%</cb> less damage.
            `,
            priceMult: 1.5,

            apply: () => {
                modifyStat(['player','parryShrapnel'], '+=3')
            }
        },
        overstock: {
            name: 'Overstock',
            desc: `
                Gain <cg>+1</cg> free shop reroll.
            `,
            priceMult: 2,

            requirement: () => {
                return player.allowShop
            },
    
            apply: () => {
                modifyStat(['shop','rerolls'], '+=1')
            }
        },
        car_battery: {
            name: 'Car Battery',
            desc: `
                Power items have a <cg>+2</cg>% chance to repeat its ability. 
            `,
            priceMult: 2,
    
            apply: () => {
                modifyStat(['player','powerItemRepeatChance'], '+=2')
            }
        },
        cannon_ball: {
            name: 'Cannon Ball',
            desc: `
                <cg>+15</cg> Damage<br>
                <cg>+5</cg> Projectile size<br>
                <cb>+20</cb> Projectile inaccuracy<br>
                <cb>-20%</cb> Projectile speed<br>
                <cb>+25%</cb> Shot cooldown 
            `,
            priceMult: 2,
    
            apply: () => {
                modifyStat(['bullet','damage'], '+=15')
                modifyStat(['bullet','size'], '+=5')
                modifyStat(['bullet','accuracy'], '+=20')
                modifyStat(['bullet','speed'], '*=0.8')
                modifyStat(['bullet','shotCooldown'], '*=1.25')
            }
        },
        bankruptcy_form: {
            name: 'Bankruptcy Form',
            desc: `
                <cg>-75%</cg> Shop reroll price 
            `,
            priceMult: 5,
    
            requirement: () => {
                return player.allowShop
            },

            apply: () => {
                modifyStat(['shop','rerollPrice'], '*=0.25')
                if(player.rerolls === 0) {
                    doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
                }
            }
        },
        lucky_charm: {
            name: 'Lucky Charm',
            desc: `
                <div class="tooltipTag" style="background-color: rgb(75,75,75); display: inline;">COMMON</div> items appear <cg>+10%</cg> less<br>
                <cg>+1</cg> Luck
            `,
            priceMult: 1.5,
    
            apply: () => {
                player.shopWeightMults[0] *= 0.9
                modifyStat(['shop','luck'],'+=1')
            }
        },
        money_trough: {
            name: 'Money Trough',
            desc: `
                Spawns a money trough that follows the player.<br>
                If it gets hit with a projectile twice, is spawns <cp>5-10</cp> random coins.<br>
                If you reach the shop without it breaking, gain money equal to your current wave <cg>*2</cg>.
            `,
            priceMult: 1.5,

            requirement: () => {
                return player.allowShop
            },
    
            apply: () => {
                const piggy = document.createElement('div')
                piggy.classList.add('entity')
                piggy.classList.add('piggy')
                piggy.pos = [player.centerPos[0]-100,player.centerPos[1]]
                piggy.rectPos = [0,0]
                piggy.dirVels = []
                piggy.speed = 0
                piggy.health = 2
                piggy.alive = true

                addStyles(piggy, {
                    position: 'absolute',
                    width: '26px',
                    height: '22px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/entities/money_trough.png)',
                    backgroundSize: 'cover'
                })

                piggy.innerHTML = `
                    <div class="enemyHealthBarContainer">
                        <div class="enemyHealthBar">
                            <div class="innerEnemyHealthBar" style="width: 100%;"></div>
                        </div>
                    </div>
                `

                piggy.updatePosition = () => {
                    addStyles(piggy, {
                        left: piggy.pos[0]+'px',
                        top: piggy.pos[1]+'px'
                    })
                }; piggy.updatePosition()

                piggy.updateHealth = () => {
                    piggy.querySelector('.innerEnemyHealthBar').style.width = piggy.health / 2 * 100 + '%'
                }

                piggy.tick = () => {
                    if(piggy.alive) {
                        const playerDis = Math.sqrt(
                            (piggy.pos[0]-player.centerPos[0])**2 +
                            (piggy.pos[1]-player.centerPos[1])**2
                        )
    
                        const playerAngle = Math.atan2(
                            player.centerPos[1]-piggy.pos[1],
                            player.centerPos[0]-piggy.pos[0]
                        )
    
                        if(playerDis > 75 && piggy.speed < 5) {
                            piggy.speed += 0.25
                        } else if(piggy.speed > 0) {
                            piggy.speed -= 0.25
                        }
                        piggy.pos[0] += Math.cos(playerAngle) * piggy.speed
                        piggy.pos[1]+= Math.sin(playerAngle) * piggy.speed
                        piggy.rectPos = [piggy.getBoundingClientRect().left,piggy.getBoundingClientRect().top]

                        piggy.pos[0] = Math.max(Math.min(piggy.pos[0],doge('area').offsetWidth-16),16)
                        piggy.pos[1] = Math.max(Math.min(piggy.pos[1],doge('area').offsetHeight-16),16)
    
                        piggy.updatePosition()
    
                        for(let i = 0; i < piggy.dirVels.length; i++) {
                            const dirVel = piggy.dirVels[i]
                            piggy.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                            piggy.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
                
                            dirVel.speed /= dirVel.div
                        }
    
                        doge('area').querySelectorAll('.projectile').forEach(proj => {
                            if(isColliding(piggy, proj) && proj.origin !== player) {
                                proj.destroy()
                                piggy.damage(proj.data.damage)
                            }
                        })
    
                        doge('area').querySelectorAll('.piggy').forEach(otherPiggy => {
                            const angle = Math.atan2(otherPiggy.pos[1] - piggy.pos[1], otherPiggy.pos[0] - piggy.pos[0])
                            if (isColliding(piggy, otherPiggy) && piggy !== otherPiggy) {
                                const distance = Math.sqrt(
                                    Math.pow(piggy.pos[0] - otherPiggy.pos[0],2) + 
                                    Math.pow(piggy.pos[1] - otherPiggy.pos[1],2)
                                )
                                
                                const overlap = (36 - distance) / 10
                                piggy.pos[0] -= Math.cos(angle) * overlap
                                piggy.pos[1] -= Math.sin(angle) * overlap                    
                            }
                        })

                        if(piggy.pos[0] > player.centerPos[0]) {
                            addStyles(piggy, {
                                scale: '1 1'
                            })
                            addStyles(piggy.querySelector('.enemyHealthBarContainer'), {
                                scale: '1 1'
                            })
                        } else {
                            addStyles(piggy, {
                                scale: '-1 1'
                            }),
                            addStyles(piggy.querySelector('.enemyHealthBarContainer'), {
                                scale: '-1 1'
                            })
                        }
                    }
                }

                doge('area').append(piggy)

                piggy.damage = () => {
                    if(piggy.alive) {
                        piggy.querySelector('.enemyHealthBarContainer').style.opacity = '1'
    
                        piggy.health--
                        piggy.health = Math.min(Math.max(piggy.health, 0),player.stats.player.maxHealth / 2)
                        piggy.querySelector('.innerEnemyHealthBar').style.width = piggy.health / 2 * 100 + '%'
    
                        if(piggy.health <= 0) {
                            piggy.alive = false
                            piggy.style.opacity = 0
                            for(let i = 0; i < DeBread.randomNum(5,10); i++) {
                                pickups.coin(getWeightedChance([500,100,20,4,1]),[...piggy.pos],5,1)
                            }

                            for(let i = 0; i < 10; i++) {
                                createParticle(
                                    0,
                                    [...piggy.pos],
                                    DeBread.randomNum(0,10),
                                    1.2,
                                    DeBread.randomNum(0,Math.PI*2,10),
                                    16,
                                    1.2,
                                    50,
                                    {
                                        color: `rgb(255,255,100)`
                                    }
                                )
                            }

                            DeBread.playSound('audio/glass.mp3',DeBread.randomNum(0.75,1,10))
                        }
                    }
                }
            }
        },
        wizard_hat: {
            name: 'Wizard Hat',
            desc: `
                <cg>+1</cg> Projectile loops<br>
                <cg>+1</cg> Projectile drill ticks<br>
                <cg>+25</cg> Range<br>
                <cb>-25%</cb> Projectile damage multiplier<br>
                <cb>-50%</cb> Projectile damage
            `,
            priceMult: 2,
            unlockable: true,
    
            apply: () => {
                modifyStat(['bullet','loops'],'+=1')
                modifyStat(['bullet','drillTicks'],'+=1')
                modifyStat(['bullet','range'],'+=25')
                modifyStat(['bullet','damageMult'],'*=0.75')
                modifyStat(['bullet','damage'],'*=0.5')
            }
        },
        mary_insurance: {
            name: 'Mary Insurance',
            desc: `
                <strong style="color: #582a7a;">Mary</strong> gains <cg>+1</cg> contact damage.
            `,
            priceMult: 1.5,
    
            apply: () => {
                modifyStat(['player','maryContactDamage'],'+=1')
            },

            requirement: () => {
                return doge('area').querySelectorAll('.mary').length > 0
            }
        },
    },
    {
        bottomless_mag: {
            name: 'Bottomless Mag',
            desc: `
                <cg>+50</cg> Max ammo
            `,
            priceMult: 0.9,
            
            apply: () => {
                modifyStat(['ammo','max'], '+=50')
            }
        },
        super_mushroom: {
            name: 'Super Mushroom',
            desc: `
                <cg>+5</cg> Damage<br>
                <cg>+1</cg> Bullet speed<br>
                <cg>+25%</cg> Reload speed<br>
                <cg>-50%</cg> Shot cooldown<br>
                <cg>+100%</cg> HP<br>
                <cg>+100</cg> Max HP<br>
            `,
    
            apply: () => {
                modifyStat(['bullet','damage'], '+=5')
                modifyStat(['bullet','speed'], '+=1')
                modifyStat(['ammo','reloadSpeed'], '*=0.75')
                modifyStat(['bullet','shotCooldown'], '*=0.5')
                player.health = player.stats.player.maxHealth
                modifyStat(['player','maxHealth'], '+=100')
            }
        },
        cluster_ammo: {
            name: 'Cluster Ammo',
            desc: `
                Bullets split into <cg>+3</cg> when hitting a wall or enemy.<br> <em style="color: grey;">Split bullets deal half damage.</em>
            `,
            priceMult: 1.5,

            apply: () => {
                modifyStat(['bullet','split'], '+=3')
                if(player.stats.bullet.splits === 0) {
                    modifyStat(['bullet','splits'], '+=1')
                }
            }
        },
        jumper_cables: {
            name: 'Jumper Cables',
            desc: `
                Using a power item retriggers its effect <cg>+1</cg> more times.
            `,
            priceMult: 2,

            apply: () => {
                modifyStat(['player','powerItemRepeats'],'+=1')
            }
        },
        backpack: {
            name: 'Backpack',
            desc: `
                Allows the player to carry <cg>2</cg> power items.<br>
                <br>
                <em>You can switch power items by pressing <strong>E</strong></em>
            `,
            priceMult: 1.5,

            apply: () => {
                if(!player.powerItem) {
                    player.powerItem = powerItems[5].empty
                }
                modifyStat(['player','canCarrySecondaryPowerItem'],'=true')
            },

            requirement: () => {
                return !player.stats.player.canCarrySecondaryPowerItem && Boolean(player.powerItem) && player.shopWeights[1] > 0
            }
        },
        chicken_alfredo: {
            name: 'Chicken Alfredo',
            desc: `
                <cg>2x</cg> Max HP<br>
                <cg>+100%</cg> HP<br>
                <em style="color: grey;">only the best!</em>
            `,
            priceMult: 0.9,
            foodItem: true,

            apply: () => {
                modifyStat(['player','maxHealth'],'*=2')
                player.damage(-player.stats.player.maxHealth)
            }
        },
        debread_sale: {
            name: 'debread.space Sale',
            desc: `
                Sets shop reroll price to <cp>$5</cp><br>
                All shop items become <cg>50%</cg> cheaper.
            `,
            priceMult: 2,

            requirement: () => {
                return player.allowShop
            },

            apply: () => {
                modifyStat(['shop','rerollPrice'],'=5')
                modifyStat(['shop','priceMult'],'*=0.5')
                if(player.rerolls === 0) {
                    doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
                }
            }
        },
        the_tophat: {
            name: 'The Tophat',
            desc: `
                All damage taken becomes reduced by <cg>+50</cg>%<br>
                <em style="color: grey;">gone but not forgotten</em>
            `,
    
            apply: () => {
                modifyStat(['player','armor'], '+=1')
            }
        },
        the_oracle: {
            name: 'The Oracle',
            desc: `
                <div class="tooltipTag" style="background: linear-gradient(to left, rgba(64, 155, 158, 1), rgba(134, 68, 172, 1)); display: inline;">MYTHIC</div> items appear <cg>+10%</cg> more
            `,
            priceMult: 2,
    
            apply: () => {
                player.shopWeightMults[4] *= 1.1
            }
        },
        gs_virus: {
            name: 'GS-VIRUS',
            desc: `
                Enemies burst into <cg>+3</cg> projectiles on death.<br>
                These projectiles use player projectile attributes.
            `,
            priceMult: 2,
    
            apply: () => {
                modifyStat(['bullet','enemyBurst'],'+=3')
            }
        },
        irish_brass_knuckles: {
            name: 'Irish Brass Knuckles',
            desc: `
                Melees apply bleeding to enemies.<br>
                <cg>+0.5</cg> Melee damage multiplier<br>
                <cg>+7</cg> Melee damage
            `,
            priceMult: 0.8,
    
            apply: () => {
                modifyStat(['melee','applyBleeding'], '=true')
                modifyStat(['melee','damageMult'], '+=0.5')
                modifyStat(['melee','damage'], '+=7')
            }
        },
        mary_duplicator: {
            name: 'Mary Duplicator',
            desc: `
                Spawns an additional <strong style="color: #582a7a;">Mary</strong>.
            `,
            priceMult: 2,
    
            apply: () => {
                upgrades[5].mary.apply()
            },

            requirement: () => {
                return doge('area').querySelectorAll('.mary').length > 0
            }
        },
        raccoon_tail: {
            name: 'Raccoon Tail',
            desc: `
                Hitting an enemy with a projectile has a <cg>+25%</cg> chance to apply bleeding and deal 1.5x damage<br>
                <cg>+7</cg> Damage<br>
                <cg>+0.5</cg> Damage multiplier<br>
                <cg>+1</cg> Bullet speed<br>
                <cg>+2</cg> Luck
            `,
            unlockable: true,
            
            apply: () => {
                modifyStat(['bullet','sharpChance'], '=25')
                modifyStat(['bullet','damage'], '+=7')
                modifyStat(['bullet','damageMult'], '+=0.5')
                modifyStat(['bullet','speed'], '+=1')
                modifyStat(['shop','luck'], '+=2')
            }
        },
        beret: {
            name: 'Beret',
            desc: `
                Explosives no longer deal damage to the player, but instead heal up to <cg>+5</cg> HP<br>
                <em style="color: grey;">I HATE YOU I HATE YOU I HATE YOU</em>
            `,
            unlockable: true,
            
            apply: () => {
                modifyStat(['player','explosiveHeal'], '+=5')
            }
        },
        used_needle: {
            name: 'Used Needle',
            desc: `
                Enables autofire<br>
                <cg>+20</cg> Max ammo<br>
                <cg>-50%</cg> Shot cooldown<br>
                <cb>-75%</cb> Damage
            `,
            unlockable: true,
            
            apply: () => {
                modifyStat(['ammo','autoFire'], '=true')
                modifyStat(['ammo','max'], '+=20')
                modifyStat(['bullet','shotCooldown'],'*=0.5')
                modifyStat(['bullet','damage'], '*=0.25')
            }
        },
        old_laptop: {
            name: 'Old Laptop',
            desc: `
                Randomizes all bullet and melee values between <strong>0.1x</strong> and <strong>10x</strong>
            `,
            priceMult: 0.75,
            unlockable: true,
            
            apply: () => {
                for(const statCat in {bullet:{},melee:{}}) {
                    for(const key in player.stats[statCat]) {
                        if(typeof player.stats[statCat][key] === 'number' && !['multishot','speedDiv'].includes(key)) {
                            // player.stats[statCat][key] *= Math.pow(10,DeBread.randomNum(-1,1,5))
                            modifyStat([statCat,key],`*=Math.pow(10,DeBread.randomNum(-1,1,5))`)
                        }
                    }
                }
                player.stats.bullet.multishot = DeBread.round(player.stats.bullet.multishot)
            }
        },
        // soap: {
        //     name: 'Soap',
        //     desc: `
        //         Enables charging rounds, dealing up to <cg>x10</cg> damage.
        //     `,
        //     unlockable: true,
            
        //     apply: () => {
        //         modifyStat(['ammo','chargeShot'], '=true')
        //         modifyStat(['ammo','chargeMultCap'], '+=10')

        //         if(player.stats.ammo.chargeTime === 0) {
        //             modifyStat(['ammo','chargeTime'], '=100')
        //         } else {
        //             modifyStat(['ammo','chargeTime'], '*=0.75')
        //         }
        //     }
        // },
        black_feather: {
            name: 'Black Feather',
            desc: `
                Every time a bullet hits an enemy, its damage gets multiplied by <cg>1.1</cg> (+<cg>0.1</cg>)
            `,
            priceMult: 1.5,
            unlockable: true,

            apply: () => {
                modifyStat(['bullet','hitDamageMult'],'+=0.1')
            }
        },
        drool: {
            name: 'Drool',
            desc: `
                The player leaves a trail of poison fields, which mimic player projectile attributes.
            `,
            priceMult: 2,
            unlockable: true,

            apply: () => {
                if(player.stats.player.droolSize === 0) {
                    modifyStat(['player','droolSize'],'=25')
                } else {
                    modifyStat(['player','droolSize'],'+=10')
                }
            }
        },
    },
    {
        // sog: {
        //     name: 'Sog',
        //     desc: `
        //         <cg>+sog</cg>
        //     `,

        //     apply: () => {
            
        //         doge('area').querySelectorAll('div').forEach(elem => {
        //             elem.style.backgroundImage = 'url(graphics/sog.png)'
        //             elem.style.backgroundSize = 'cover'
        //         })
        //     }
        // },
        // poop_upgrade: {
        //     name: 'Poop Upgrade',
        //     desc: `
        //         Dont use this<br>
        //         <em style="color: grey; font-size: 0.75em;">By plinkel</em>
        //         `,

        //     apply: () => {
        //         window.alert('you did this.')
        //         let repeats = 0
        //         setInterval(() => {
        //             for(let i = 0; i < repeats; i++) {
        //                 createExplosion([DeBread.randomNum(0,doge('area').offsetWidth),DeBread.randomNum(0,doge('area').offsetHeight)], DeBread.randomNum(100,250)+repeats, 5, 100)
        //             }

        //             spawnEnemy([0,0],minibosses.plonk,10000,0)

        //             repeats++
        //         }, 100)

        //         setTimeout(() => {
        //             openPrompt('poop upgrade warning', 'You softlocked your game, refreshing in 5 seconds...', {})
        //             setTimeout(() => {
        //                 window.location.reload()
        //             }, 5000);
        //         }, 10000);
        //     }
        // },
        nuke: {
            name: 'Nuke',
            desc: `
                Creates a giant explosion, dealing <cg>10,000</cg> damage.
            `,

            apply: () => {
                createExplosion([doge('area').offsetWidth / 2, doge('area').offsetHeight / 2], doge('area').offsetWidth, 10000, 250, true)
            }
        },
        dummy_nuke: {
            name: 'Dummy Nuke',
            desc: `
                Creates a giant explosion, dealing <strong>0</strong> damage.
            `,

            apply: () => {
                createExplosion([doge('area').offsetWidth / 2, doge('area').offsetHeight / 2], doge('area').offsetWidth, 0, 250, true)
            }
        },
        pirate_token: {
            name: 'Pirate Shop Token',
            desc: `
                Sets shop reroll price to <cp>$10</cp><br>
                All shop items become <cg>Free</cg>.
            `,
            priceMult: 2,

            requirement: () => {
                return player.allowShop
            },

            apply: () => {
                modifyStat(['shop','rerollPrice'],'=10')
                modifyStat(['shop','priceMult'],'=0')
                if(player.rerolls === 0) {
                    doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
                }
            }
        },
        mary: {
            name: 'Mary',
            desc: `
                <em style="color: grey;">Character exclusive</em><br>
                Spawns Mary, who follows close by and fires thier own weapon, copying all player bullet and ammo attributes.<br>
                <cp>!</cp> Only works while playing as <strong style="color: #fa640a;">Luke</strong>.
            `,

            apply: () => {
                const mary = document.createElement('div')
                mary.classList.add('entity')
                mary.classList.add('mary')
                mary.pos = [player.centerPos[0]-100,player.centerPos[1]]
                mary.rectPos = [0,0]
                mary.dirVels = []
                mary.speed = 0
                mary.health = player.stats.player.maxHealth / 2
                mary.alive = true

                addStyles(mary, {
                    position: 'absolute',
                    width: '32px',
                    height: '32px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/entities/mary.png)',
                    backgroundSize: 'cover'
                })

                mary.innerHTML = `
                    <div class="enemyHealthBarContainer">
                        <div class="enemyHealthBar">
                            <div class="innerEnemyHealthBar" style="width: 100%;"></div>
                        </div>
                    </div>
                `

                const maryWeapon = document.createElement('div')
                maryWeapon.innerHTML = '<img src="graphics/weapons/MP5SD.png" width="40">'
                maryWeapon.dirVels = []
                maryWeapon.classList.add('entity')
                mary.weapon = maryWeapon
                addStyles(maryWeapon, {
                    position: 'absolute',
                    zIndex: '4',
                    pointerEvents: 'none',
                    translate: '-50% -50%',
                    transition: 'left linear 100ms, top linear 100ms, scale ease-in-out 500ms',
                })

                doge('area').append(maryWeapon)
                
                mary.updatePosition = () => {
                    addStyles(mary, {
                        left: mary.pos[0]+'px',
                        top: mary.pos[1]+'px'
                    })
                }; mary.updatePosition()

                mary.tick = () => {
                    if(mary.alive) {
                        const playerDis = Math.sqrt(
                            (mary.pos[0]-player.centerPos[0])**2 +
                            (mary.pos[1]-player.centerPos[1])**2
                        )
    
                        const playerAngle = Math.atan2(
                            player.centerPos[1]-mary.pos[1],
                            player.centerPos[0]-mary.pos[0]
                        )
    
                        if(playerDis > 75 && mary.speed < 5) {
                            mary.speed += 0.25
                        } else if(mary.speed > 0) {
                            mary.speed -= 0.25
                        }
                        mary.pos[0] += Math.cos(playerAngle) * mary.speed
                        mary.pos[1]+= Math.sin(playerAngle) * mary.speed
                        mary.rectPos = [mary.getBoundingClientRect().left,mary.getBoundingClientRect().top]

                        mary.pos[0] = Math.max(Math.min(mary.pos[0],doge('area').offsetWidth-16),16)
                        mary.pos[1] = Math.max(Math.min(mary.pos[1],doge('area').offsetHeight-16),16)
    
                        mary.updatePosition()
    
                        const angle = Math.atan2(e.cursorPos[1] - mary.rectPos[1] - mary.offsetHeight / 2, e.cursorPos[0] - mary.rectPos[0] - mary.offsetWidth / 2)
                        const weapon = weapons[player.weapon]
                        const cursorDisance = Math.sqrt(
                            Math.pow(mary.rectPos[0] + mary.offsetWidth / 2 - e.cursorPos[0], 2)+
                            Math.pow(mary.rectPos[1] + mary.offsetHeight / 2 - e.cursorPos[1], 2)
                        ) + (weapon.textureSize[0] + weapon.textureSize[1])/2
                                
                        maryWeapon.pos = [
                            Math.max(Math.min(mary.pos[0] + Math.cos(angle) * Math.min(cursorDisance / 2, player.stats.player.maxWeaponDistance), doge('area').offsetWidth), 0),
                            Math.max(Math.min(mary.pos[1] + Math.sin(angle) * Math.min(cursorDisance / 2, player.stats.player.maxWeaponDistance), doge('area').offsetHeight), 0)
                        ]
    
                        for(let i = 0; i < maryWeapon.dirVels.length; i++) {
                            const dirVel = maryWeapon.dirVels[i]
                            maryWeapon.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                            maryWeapon.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
                
                            dirVel.speed /= dirVel.div
                            if(Math.abs(dirVel.speed) <= 0.1) {
                                maryWeapon.dirVels.splice(i, 1)
                            }
                        }
    
                        for(let i = 0; i < mary.dirVels.length; i++) {
                            const dirVel = mary.dirVels[i]
                            mary.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                            mary.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
                
                            dirVel.speed /= dirVel.div
                            if(Math.abs(dirVel.speed) <= 0.1) {
                                maryWeapon.dirVels.splice(i, 1)
                            }
                        }
    
                        let yScale = 1
                        if(maryWeapon.pos[0] < mary.pos[0]) yScale = -1
    
                        addStyles(maryWeapon, {
                            left: maryWeapon.pos[0]+'px',
                            top: maryWeapon.pos[1]+'px',
                            rotate: angle+'rad',
                            transform: `scale(1, ${yScale})`
                        })
    
                        doge('area').querySelectorAll('.projectile').forEach(proj => {
                            if(isColliding(mary, proj) && proj.origin !== player) {
                                proj.destroy()
                                mary.damage(proj.data.damage)
                            }
                        })
    
                        doge('area').querySelectorAll('.mary').forEach(otherMary => {
                            const angle = Math.atan2(otherMary.pos[1] - mary.pos[1], otherMary.pos[0] - mary.pos[0])
                            if (isColliding(mary, otherMary) && mary !== otherMary) {
                                const distance = Math.sqrt(
                                    Math.pow(mary.pos[0] - otherMary.pos[0],2) + 
                                    Math.pow(mary.pos[1] - otherMary.pos[1],2)
                                )
                                
                                const overlap = (36 - distance) / 10
                                mary.pos[0] -= Math.cos(angle) * overlap
                                mary.pos[1] -= Math.sin(angle) * overlap                    
                            }
                        })

                        if(player.stats.player.maryContactDamage) {
                            elems.enemies.forEach(enemy => {
                                if(isColliding(enemy, mary)) {
                                    enemy.data.damage(player.stats.player.maryContactDamage)
                                }
                            })
                        }

                        const frames = {
                            "-3": 0,
                            "-2": 1,
                            "-1": 2,
                            "0": 5,
                            "1": 8,
                            "2": 7,
                            "3": 6,
                            "4": 3,
                            "-4": 3
                        }

                        const dir = Math.round(angle / (Math.PI / 4))
                        mary.style.backgroundPosition = `-${(frames[dir] * 32) + 2 * frames[dir]}px 0px`
                    }
                }

                doge('area').append(mary)

                mary.damage = amount => {
                    if(mary.alive) {
                        mary.querySelector('.enemyHealthBarContainer').style.opacity = '1'
    
                        mary.health -= amount
                        mary.health = Math.min(Math.max(mary.health, 0),player.stats.player.maxHealth / 2)
                        mary.querySelector('.innerEnemyHealthBar').style.width = mary.health / (player.stats.player.maxHealth / 2) * 100 + '%'
    
                        if(mary.health <= 0) {
                            mary.alive = false
                            mary.style.opacity = 0
                            maryWeapon.style.opacity = 0

                            for(let i = 0; i < 10; i++) {
                                createParticle(
                                    0,
                                    [...mary.pos],
                                    DeBread.randomNum(0,10),
                                    1.1,
                                    DeBread.randomNum(0,Math.PI*2,10),
                                    16,
                                    1.1,
                                    50,
                                    {
                                        color: `#793a80`
                                    }
                                )
                            }
                        }
                    }
                }

                mary.shoot = () => {
                    if(mary.alive) {
                        const cursorDist = Math.sqrt(Math.pow(mary.pos[0] - e.relCursorPos[0],2) + Math.pow(mary.pos[1] - e.relCursorPos[1],2)) / 100
                        const bulletAngle = Math.atan2(
                            maryWeapon.pos[1] - DeBread.randomNum(
                                e.relCursorPos[1] - player.stats.bullet.accuracy / 2 * cursorDist, 
                                e.relCursorPos[1] + player.stats.bullet.accuracy / 2 * cursorDist
                            ), 
                            maryWeapon.pos[0] - DeBread.randomNum(
                                e.relCursorPos[0] - player.stats.bullet.accuracy / 2 * cursorDist, 
                                e.relCursorPos[0] + player.stats.bullet.accuracy / 2 * cursorDist
                            )
                        )
                        
                        DeBread.playSound('audio/shoot.mp3', DeBread.randomNum(0.95,1.05,5), false)
                        
                        for(let i = 0; i < player.stats.bullet.multishot; i++) {
                            mary.dirVels.push({angle: bulletAngle, speed: player.stats.bullet.recoil, div: 1.25})
                            maryWeapon.dirVels.push({angle: bulletAngle, speed: player.stats.bullet.physRecoil, div: 1.25})
        
                            const t = (i - (DeBread.round(player.stats.bullet.multishot) - 1) / 2)
                            const offset = (t / DeBread.round(player.stats.bullet.multishot)) * Math.PI / 12
                            
                            createProjectile(
                                0,
                                [...maryWeapon.pos],
                                bulletAngle,
                                player.stats.bullet,
                                elems.enemies,
                                player
                            )
    
                            for(let i = 0; i < 5; i++) {
                                createParticle(
                                    1,
                                    [...maryWeapon.pos], //position 
                                    player.stats.bullet.speed * DeBread.randomNum(0.5,1.5,10), 
                                    1.1,
                                    bulletAngle + offset - Math.PI + DeBread.randomNum(-0.25,0.25,10), 
                                    player.stats.bullet.size / 2, //size
                                    1.25,
                                    25,
                                    {
                                        color: `rgb(255,255,255)`
                                    }
                                )
                            }
    
                            maryWeapon.style.animation = ''
                            requestAnimationFrame(() => {
                                maryWeapon.style.animation = 'weaponSquish 100ms ease-out 1 forwards'
                            })
                        }
        
                        for(let i = 0; i < player.stats.bullet.multishot; i++) {
                            document.querySelectorAll('.wisp').forEach(wisp => {
                                const angle = Math.atan2(
                                    wisp.pos[1] - DeBread.randomNum(
                                        e.relCursorPos[1] - player.stats.bullet.accuracy / 2 * cursorDist, 
                                        e.relCursorPos[1] + player.stats.bullet.accuracy / 2 * cursorDist
                                    ), 
                                    wisp.pos[0] + doge('weapon').offsetWidth / 2 - DeBread.randomNum(
                                        e.relCursorPos[0] - player.stats.bullet.accuracy / 2 * cursorDist, 
                                        e.relCursorPos[0] + player.stats.bullet.accuracy / 2 * cursorDist
                                    ) 
                                )
                                createProjectile(player.stats.bullet.style, [...wisp.pos], angle, player.stats.bullet, elems.enemies, player, {damage: player.stats.bullet.damage / 2})
                            })
                            updateUI()
                            player.stats.bullet.lastShotDate = e.gameUpdates
                        }
                    }
                }
            }
        }
    },
    {
        error: {
            name: () => {
                let name = ''

                for(let i = 0; i < DeBread.randomNum(3,7); i++) {
                    const randomRarity = DeBread.randomNum(0,upgrades.length-2)
                    const randomUpgrade = Object.keys(upgrades[randomRarity])[DeBread.randomNum(0,Object.keys(upgrades[randomRarity]).length-1)]
                    const randomDesc = upgrades[randomRarity][randomUpgrade].name

                    name += randomDesc.substr(DeBread.randomNum(0,5),DeBread.randomNum(5,10))
                }

                return name 
            },
            animatedTexture: true,
            desc: () => {
                let desc = ''

                for(let i = 0; i < DeBread.randomNum(5,15); i++) {
                    const randomRarity = DeBread.randomNum(0,upgrades.length-2)
                    const randomUpgrade = Object.keys(upgrades[randomRarity])[DeBread.randomNum(0,Object.keys(upgrades[randomRarity]).length-1)]
                    const randomDesc = upgrades[randomRarity][randomUpgrade].desc

                    desc += randomDesc.substr(DeBread.randomNum(0,5),DeBread.randomNum(10,50))
                }

                return desc
            },

            apply: () => {
                for(let i = 0; i < DeBread.randomNum(1,3); i++) {
                    const whenEvents = [player.events.onDamage, player.events.onHeal, player.events.onEnemyDeath, player.events.onWaveIncrease, player.events.onReloadFinish, player.events.onParry, player.events.onPickupCollected, player.events.onConsumableUse, player.events.onPowerItemUse]
                    const randomWhenEvent = getRandom(whenEvents)
                    const doEvents = [
                        //Spawn floor item
                        {
                            arguements: ['chance','pos','num'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0]) {
                                    const randomItem = getRandomItem(arguements[2])
                                    createFloorItem(arguements[1](), randomItem.key, randomItem.data)
                                }
                            }
                        },

                        //Spawn consumable
                        {
                            arguements: ['chance','pos','num'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0]) {
                                    const randomConsumable = getRandomConsumable()
                                    createFloorConsumable(arguements[1],randomConsumable.data)
                                }
                            }
                        },
    
                        //Spawn enemy
                        {
                            arguements: ['chance','pos','enemy','num'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0] / 2) {
                                    spawnEnemy(arguements[1](),arguements[2],DeBread.round((arguements[3]+10)/3),50)
                                }
                            }
                        },
    
                        //Use power item
                        {
                            arguements: ['chance','powerItem'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0]) {
                                    arguements[1].use()
                                }
                            }
                        },

                        //Use consumable
                        {
                            arguements: ['chance','consumable'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0]) {
                                    arguements[1].use()
                                }
                            }
                        },

                        //Apply item
                        {
                            arguements: ['chance','item'],
                            do: (arguements) => {
                                if(DeBread.randomNum(1,100) < arguements[0] / 2) {
                                    arguements[1].data.apply()

                                    player.itemsBought.push({
                                        data: arguements[1].data,
                                        id: arguements[1].key,
                                    })
                                }
                            }                       
                        }
                    ]
    
                    const randomDoEvent = getRandom(doEvents)
    
                    const possiblePos = [
                        () => {return [DeBread.randomNum(0,doge('area').offsetWidth),DeBread.randomNum(0,doge('area').offsetHeight)]},
                        () => {return [...(elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)]?.data.centerPos ?? [DeBread.randomNum(0,doge('area').offsetWidth),DeBread.randomNum(0,doge('area').offsetHeight)])]},
                        () => {return [...player.centerPos]}
                    ]
    
                    const constArguements = []
                    for(arguement of randomDoEvent.arguements) {
                        switch (arguement) { //first time ever using a switch case
                            case "pos":
                                constArguements.push(getRandom(possiblePos))
                                break
                            case "num":
                                constArguements.push(DeBread.randomNum(-10,10,10))
                                break
                            case "chance":
                                constArguements.push(DeBread.randomNum(10,90))
                                break
                            case "enemy":
                                let enemyChosen = false
                                let enemyList = enemies
    
                                if(DeBread.randomNum(1,100) === 1) {
                                    enemyList = bosses
                                } else if(DeBread.randomNum(1,25) === 1) {
                                    enemyList = minibosses
                                }
    
                                while(!enemyChosen) {
                                    const randomEnemy = getRandom(enemyList)
    
                                    if(randomEnemy.health < 10000) {
                                        enemyChosen = true
                                        constArguements.push(randomEnemy)
                                    }
                                }
    
                                break
                            case "powerItem":
                                constArguements.push(getRandom(getRandom(powerItems,["5","6"])))
                                break
                            case "consumable":
                                constArguements.push(getRandom(getRandom(consumables,["5","6"])))
                                break
                            case "item":
                                constArguements.push(getRandomItem())
                                break
                        }
                    }
    
                    randomWhenEvent.push(() => {randomDoEvent.do(constArguements)})
                }
            }
        }
    }
]

const rarities = [
    {
        name: 'COMMON',
        color: 'rgb(75,75,75)',
        costBase: 3
    },
    {
        name: 'UNCOMMON',
        color: 'rgb(66, 112, 62)',
        costBase: 7
    },
    {
        name: 'RARE',
        color: 'rgb(61, 123, 151)',
        costBase: 25
    },
    {
        name: 'EPIC',
        color: 'rgb(103, 61, 151)',
        costBase: 50
    },
    {
        name: 'MYTHIC',
        color: 'linear-gradient(to left, rgba(64, 155, 158, 1), rgba(134, 68, 172, 1))',
        costBase: 100
    },
    {
        name: 'SANDBOX',
        color: 'rgb(164, 140, 73)',
        costBase: 3
    },
    {
        name: undefined,
        color:undefined
    }
]

function openShop(upgradeList) {
    if(player.alive) {
        e.gameActive = false
        player.rerolls = player.stats.shop.rerolls
        doge('gameShopContainer').style.display = 'flex'

        if(player.stats.shop.rerolls > 0) {
            doge('rerollPrice').innerText = `(${player.rerolls})`
        } else {
            doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
        }
        doge('gameShopTitle').innerText = 'Shop :)'
        applyFlowText(doge('gameShopTitle'))

        // function updateBankinfo() {
        //     doge('bankBalance').innerText = '$'+formatNumber(Math.floor(saveData.bankMoney))
        //     doge('bankBalanceCents').innerText = `.${Math.min(Math.floor(DeBread.round(saveData.bankMoney - Math.floor(saveData.bankMoney), 2)*100),99)}`.padEnd(3,0)
        // } updateBankinfo()

        // //Deposit
        // doge('bankDeposit').onclick = () => {
        //     saveData.bankMoney += player.money / 10
        //     player.getMoney(-player.money / 10)
        //     updateBankinfo()
        // }

        // //Withdrawl
        // doge('bankWithdrawl').onclick = () => {
        //     player.getMoney(saveData.bankMoney / 10)
        //     saveData.bankMoney -= player.money / 10
        //     updateBankinfo()
        // }

        doge('gameShopUpgradesButtons').style.display = 'flex'
        
        createShopItems(upgradeList)

        for(const key in player.moneyBonusQueue) {
            const data = player.moneyBonusQueue[key]
            createTimeout(() => {
                const bonus = document.createElement('div')
                bonus.innerHTML = `<strong>+${`${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.floor(data.value))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`}</strong> <span style="color: grey;">-</span> <span style="color: white;">${data.text}</span>`
                addStyles(bonus, {
                    color: 'rgb(255, 255, 100)',
                    width: 'fit-content',
                    animation: 'moneyBonusIn 250ms ease-out 1 forwards'
                })
                doge('gameBonusContainer').append(bonus)

                createTimeout(() => {
                    bonus.style.animation = 'moneyBonusOut 500ms cubic-bezier(.5,-0.75,.9,.5) 1 forwards'
                    createTimeout(() => {
                        bonus.remove()
                        player.getMoney(data.value)
                        DeBread.playSound(`audio/money${DeBread.randomNum(0,3)}.mp3`,0.5, DeBread.randomNum(0.9,1.1,3), false)
                    }, 24);
                }, 75);
            }, 100 * key);   
        }

        player.moneyBonusQueue = []
    }
    updateShopTab()
}

function createShopItems(items, type) {
    let randomItems = []
    let randomItemsIDs = []

    let playerElixirs = [...player.elixirIDs]
    let chosenPlayerElixirs = []
    if(items) {
        randomItems = items
    } else {        
        for(let i = 0; i < player.stats.shop.upgrades; i++) {
            const itemType = type ?? getWeightedChance(player.shopWeights)
    
            let itemList = []
            if(itemType === 0) {
                itemList = upgrades
            } else if(itemType === 1) {
                itemList = powerItems
            } else if(itemType === 2) {
                itemList = elixirs
            } else if(itemType === 3) {
                itemList = consumables
            }
    
            let rarity = 0
            if(itemType !== 2) {
                rarity = getWeightedChance([
                    (55 + player.stats.shop.luck) * player.shopWeightMults[0],
                    (27 + 1.25*player.stats.shop.luck) * player.shopWeightMults[1],
                    (16 + 1.25*player.stats.shop.luck) * player.shopWeightMults[2],
                    (1.95 + 1.25*player.stats.shop.luck) * player.shopWeightMults[3],
                    (0.01 + 0.05*player.stats.shop.luck) * player.shopWeightMults[4]
                ])
            }
            
            let attempts = 0
            let itemChosen = false

            if(playerElixirs.length >= 3 && itemType === 2) {
                while(!itemChosen) {
                    const randomIndex = DeBread.randomNum(0, playerElixirs.length - 1)
                    const elixirID = playerElixirs[randomIndex]

                    const elixirIndex = player.elixirIDs.indexOf(elixirID)
                    const randomElixir = player.elixirs[elixirIndex]

                    if(!chosenPlayerElixirs.includes(elixirID)) {
                        itemChosen = true

                        randomItems.push({
                            data: randomElixir,
                            id: elixirID,
                            rarity: 0,
                            type: 2,
                            cost: DeBread.round(rarities[rarity].costBase * (1 + player.wave / 50) * (randomElixir.priceMult ?? 1)) * player.stats.shop.priceMult
                        })

                        randomItemsIDs.push(elixirID)
                        chosenPlayerElixirs.push(elixirID)

                        playerElixirs.splice(randomIndex, 1)
                    }

                    attempts++
                    if(attempts > 1000) break
                }
            } else {
                while(!itemChosen) {
                    const keys = Object.keys(itemList[rarity])
                    let filteredKeys = keys

                    if(itemType === 2) {
                        if(player.elixirIDs.length >= 3) {
                            filteredKeys = keys.filter(k => player.elixirIDs.includes(Number(k)))
                        } else {
                            filteredKeys = keys.filter(k => !player.elixirIDs.includes(Number(k)))
                        }
                    }

                    if(filteredKeys.length === 0) break

                    const randomKey = filteredKeys[DeBread.randomNum(0, filteredKeys.length - 1)]
                    const randomItem = itemList[rarity][randomKey]

                    let itemCost = DeBread.round(rarities[rarity].costBase * (1 + player.wave / 50) * (randomItem.priceMult ?? 1)) * player.stats.shop.priceMult
                    
                    if(saveData.selectedChallenges.includes('classic')) itemCost = 0

                    let isUnlocked = true
                    if(randomItem.unlockable) {
                        if(!saveData.stats.unlocked[['items','powerItems','elixirs'][itemType]].includes(randomKey) || saveData.settings.devMode) {
                            isUnlocked = false
                        }
                    }

                    let meetsRequirement = true
                    if(randomItem.requirement) {
                        meetsRequirement = randomItem.requirement()
                    }

                    let isSpicy = false
                    if(DeBread.randomNum(1,100) <= player.stats.shop.pepsifyChance) {
                        isSpicy = true                        
                    }

                    if(DeBread.randomNum(1,137500) === 1) {
                        itemChosen = true
                        randomItems.push({
                            data: upgrades[5].pirate_token,
                            rarity: 5,
                            type: 0,
                            id: 'pirate_token',
                            cost: 1000,
                        })

                        console.log('hooooly shit')

                        break
                    }

                    if(!randomItemsIDs.includes(randomKey) && !saveData.selectedChallenges.includes('abstract') && isUnlocked && meetsRequirement) {
                        itemChosen = true
                        randomItems.push({
                            data: randomItem,
                            id: randomKey,
                            rarity: rarity,
                            type: itemType,
                            cost: itemCost,
                            spicy: isSpicy
                        })
                        randomItemsIDs.push(randomKey)
                    }
    
                    attempts++
    
                    if(attempts > 500) {
                        itemChosen = true
                        randomItems.push({
                            data: upgrades[6].error,
                            rarity: 6,
                            type: 0,
                            id: 'error',
                            cost: 100,
                        })
    
                        break
                    }
                }
            }

        }
    }

    doge('gameShopUpgrades').innerHTML = ''
    for(const key in randomItems) {
        let item = randomItems[key].data
        const itemMeta = randomItems[key]
        const itemSlot = document.createElement('div')
        itemSlot.classList.add('shopItem')
        itemSlot.data = itemMeta

        let textureExtension = 'png'
        if(item.animatedTexture) textureExtension = 'gif'

        let texturePath = 'upgrades'
        if(randomItems[key].type === 1) {
            texturePath = 'powerItems'
        } else if(randomItems[key].type === 2) {
            texturePath = 'elixirs'
            //Adjust cost to specified elixir cost

            if(player.elixirIDs.includes(itemMeta.id)) {
                const elixirIndex = player.elixirIDs.indexOf(itemMeta.id)
                const boughtElixir = player.elixirs[elixirIndex]
                item = boughtElixir
            }

            let totalCost = item.baseCost
            for(let i = 0; i < item.tier; i++) {
                totalCost *= item.costIncrease
            }

            itemMeta.cost = totalCost
        } else if(randomItems[key].type === 3) {
            texturePath = 'consumables'
        }

        itemSlot.innerHTML = `
            <div class="shopElixirTier">
                <span>${roman(item.tier+1)}</span>
            </div>
            <div class="shopItemPrice">
                <span>${`${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(itemMeta.cost)+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`}</span>
            </div>
            <img src="graphics/${texturePath}/${randomItems[key].key ?? randomItems[key].id}.${textureExtension}">
        `

        if(item.tier === undefined) {
            itemSlot.querySelector('.shopElixirTier').remove()
        }

        doge('gameShopUpgrades').append(itemSlot)
        itemSlot.style.animation = `shopItemIn 500ms cubic-bezier(0,1,.5,1) ${Math.min(key * 100,1000)}ms 1 forwards`

        if(itemMeta.rarity === 4) {
            itemSlot.style.animation += ', mythicBorder 5s linear infinite forwards'
            itemSlot.querySelector('img').style.animation = 'mythicGlow 5s linear infinite forwards'
        } else {
            itemSlot.querySelector('img').style.filter = `drop-shadow(0px 0px 5px ${rarities[itemMeta.rarity].color})`
            itemSlot.style.boxShadow = `inset 0px 0px 0px 5px ${rarities[itemMeta.rarity].color}`
        }

        if(itemMeta.spicy) {
            itemSlot.style.backgroundImage = 'url(graphics/spicyItem.png)'
            itemSlot.style.backgroundSize = 'cover'
            itemSlot.querySelector('img').style.filter = 'grayscale() brightness(25%)'
        }

        itemSlot.onmouseenter = () => {
            const itemRect = itemSlot.getBoundingClientRect()

            //literally just for the error item

            let itemName = item.name
            if(typeof item.name === 'function') {
                itemName = item.name()
            }

            let itemDesc = item.desc
            if(typeof item.desc === 'function') {
                itemDesc = item.desc()
            }

            if(itemMeta.type === 2) {
                itemDesc += `<br><br>Tier <cs>${roman(item.tier)}</cs> -> <cs>${roman(item.tier+1)}</cs>`

                if(item.buyLimit < Infinity) {
                    itemDesc += `<br>Maxes out at tier <cs>${roman(item.buyLimit)}</cs>`
                }
            }

            if(itemMeta.spicy) {
                itemDesc = `<strong style="color: #532c4e;">PEPSIFIED</strong><br>This item cannot be bought!`
            }

            tooltip(
                [itemRect.left + itemSlot.offsetWidth / 2, itemRect.top + itemSlot.offsetHeight + 12], 
                itemName,
                [
                    {text: rarities[randomItems[key].rarity].name, col: rarities[randomItems[key].rarity].color},
                    {text: ['ITEM','POWER ITEM','ELIXIR','CONSUMABLE'][itemMeta.type], col: 'rgb(50,50,50)'}
                ], 
                itemDesc, 
                itemMeta.cost
            )
        }

        itemSlot.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }

        itemSlot.onclick = () => {
            let underBuyLimit = true

            if(itemMeta.type === 2) {
                if(item.tier >= item.buyLimit) {
                    underBuyLimit = false
                }
            }

            if(player.money >= randomItems[key].cost && underBuyLimit && !itemMeta.spicy) {
                if(itemMeta.type === 0) { //Items
                    item.apply()
                    itemSlot.sellOut()

                    player.itemsBought.push(randomItems[key])
                } else if(itemMeta.type === 1) { //Power items
                    if(!player.powerItem) {
                        player.powerItem = item
                        itemSlot.sellOut()
                    } else if(!player.secondaryPowerItem && player.stats.player.canCarrySecondaryPowerItem) {
                        player.secondaryPowerItem = item
                        itemSlot.sellOut()
                    } else if(saveData.settings.showPowerItemWarning) {
                        openPrompt('Warning!','Buying this power item will override your current one! Are you sure?',[{text: 'Yeah', onclick: () => {player.powerItem?.onReplace?.(player.powerItem); player.powerItem = item; itemSlot.sellOut(); closePrompt()}},{text: 'PLEASE NO', onclick: () => {closePrompt()}}])
                    } else {
                        player.powerItem?.onReplace?.(player.powerItem)
                        player.powerItem = item
                        itemSlot.sellOut()
                    }

                } else if(itemMeta.type === 2) { //Elixirs
                    //Elixir shit
                    
                    if(!player.elixirIDs.includes(itemMeta.id)) {
                        player.elixirIDs.push(itemMeta.id)
                        player.elixirs.push(itemMeta.data)
                    }

                    const elixirIndex = player.elixirIDs.indexOf(itemMeta.id)
                    const boughtElixir = player.elixirs[elixirIndex]
                    boughtElixir.tier++
                    boughtElixir.apply()

                    itemSlot.sellOut()
                } else if(itemMeta.type === 3) { //Consumables
                    player.consumable = item
                    itemSlot.sellOut()
                }
            }

            if(saveData.selectedChallenges.includes('classic')) closeShop()
        }
        
        itemSlot.sellOut = () => {
            player.getMoney(-randomItems[key].cost)
            player.gameOverStats.items++
            player.gameOverStats.moneySpent += randomItems[key].cost
            itemSlot.style.pointerEvents = 'none'
            itemSlot.querySelector('.shopItemPrice').innerText = 'SOLD OUT'
            itemSlot.style.filter = 'grayscale(1) brightness(50%)'
            updateUI()

            updateShopTab()
            
            if(player.tutorial.stage === 20) {
                player.tutorial.goalValue++
                updateTutorialGoal()
            }

            const typeNames = [
                'items',
                'powerItems',
                'elixirs',
                'consumables'
            ]

            if(![2,3].includes(saveData.gameSettings.gamemode) && saveData.selectedChallenges.length === 0) {
                const collectionList = saveData.stats.collection[typeNames[itemMeta.type]]
                let collectionHasItem = false
                for(const key in collectionList) {
                    if(collectionList[key].name === item.name) {
                        collectionList[key].count++
                        collectionHasItem = true
                        break
                    }
                }
    
                if(!collectionHasItem) {
                    collectionList.push({
                        name: item.name,
                        count: 1,
                    })
                }

                if(item.foodItem) {
                    saveData.stats.list.foodItemsBought++

                    if(saveData.stats.list.foodItemsBought >= 10) {
                        getAchievement('The_Feast')
                    }
                }
            }


            player.itemsBoughtInCurrentShop++

            // if(
            //     !saveData.stats.itemsCollected.includes(randomItems[key].id) &&
            //     ![2,3].includes(saveData.gameSettings.gamemode) &&
            //     saveData.selectedChallenge === 'none'
            // ) {
            //     saveData.stats.itemsCollected.push(randomItems[key].id)
            // }
            save()
        }
    }
}

function updateShopTab() {
    const powerItemDiv = doge('shopTab-powerItem').querySelector('div')
    if(player.powerItem) {
        const divRect = powerItemDiv.getBoundingClientRect()
        powerItemDiv.querySelector('img').style.opacity = '1'
        powerItemDiv.querySelector('img').src = `graphics/powerItems/${player.powerItem.name.toLowerCase().replaceAll(' ','_')}.png`

        powerItemDiv.onmouseenter = () => {
            if(player.powerItem) {
                tooltip(
                    [divRect.left + powerItemDiv.offsetWidth / 2, divRect.top + powerItemDiv.offsetHeight + 24], 
                    player.powerItem.name,
                    [{text: 'POWER ITEM', col: 'rgb(50,50,50)'}], 
                    player.powerItem.desc
                )
            }
        }

        powerItemDiv.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }
    } else {
        powerItemDiv.querySelector('img').style.opacity = '0'
    }

    const consumableDiv = doge('shopTab-consumable').querySelector('div')
    if(player.consumable) {
        const divRect = consumableDiv.getBoundingClientRect()
        consumableDiv.querySelector('img').style.opacity = '1'
        consumableDiv.querySelector('img').src = `graphics/consumables/${player.consumable.key}.png`

        consumableDiv.onmouseenter = () => {
            if(player.consumable) {
                tooltip(
                    [divRect.left + consumableDiv.offsetWidth / 2, divRect.top + consumableDiv.offsetHeight + 24], 
                    player.consumable.name,
                    [{text: 'CONSUMABLE', col: 'rgb(50,50,50)'}], 
                    player.consumable.desc
                )
            }
        }

        consumableDiv.onmouseleave = () => {
            doge('tooltip').style.opacity = '0'
        }
    } else {
        consumableDiv.querySelector('img').style.opacity = '0'
    }

    for(let i = 0; i < 3; i++) {
        const elixir = player.elixirs[i]
        const elixirDiv = doge('shopTab-elixirs').querySelectorAll('.gameShopTabItem')[i]
        const divRect = elixirDiv.getBoundingClientRect()
        const tier = elixirDiv.querySelector('.gameShopElixirsTabTier').querySelector('span')
        
        if(player.elixirIDs[i]) {
            elixirDiv.querySelector('img').style.opacity = '1'
            elixirDiv.querySelector('img').src = `graphics/elixirs/${player.elixirIDs[i]}.png`
            tier.innerText = roman(player.elixirs[i].tier)

            elixirDiv.onmouseenter = () => {
                let elixirDesc = elixir.desc
                elixirDesc += `<br><br>Tier <cs>${roman(elixir.tier)}</cs>`

                if(elixir.buyLimit < Infinity) {
                    elixirDesc += `<br>Maxes out at tier <cs>${roman(elixir.buyLimit)}</cs>`
                }

                tooltip(
                    [divRect.left + elixirDiv.offsetWidth / 2, divRect.top + elixirDiv.offsetHeight + 24], 
                    elixir.name,
                    [{text: 'ELIXIR', col: 'rgb(50,50,50)'}], 
                    elixirDesc
                )
            }

            elixirDiv.onmouseleave = () => {
                doge('tooltip').style.opacity = '0'
            }
        } else {
            elixirDiv.querySelector('img').style.opacity = '0'
            tier.innerText = '0'
        }
    }
}

function rerollShop() {
    if(player.rerolls === 0 && player.money > player.stats.shop.rerollPrice) {
        player.getMoney(-player.stats.shop.rerollPrice)
        modifyStat(['shop','rerollPrice'],'*=1.1')
        doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`

        createShopItems()
        saveData.stats.list.Times_Rerolled++
    }

    if(player.rerolls > 0) {
        player.rerolls--
        doge('rerollPrice').innerText = `(${player.rerolls})`
        createShopItems()
        saveData.stats.list.Times_Rerolled++

        player.gameOverStats.rerolls++

        if(player.rerolls === 0) {
            doge('rerollPrice').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.ceil(player.stats.shop.rerollPrice))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
        }
    }

    if(saveData.stats.list.Times_Rerolled >= 500) {
        getAchievement('Reroll_Addict')
    }
}

function closeShop() {
    doge('gameShopUpgrades').innerHTML = ''
    doge('gameShopContainer').style.display = 'none'
    doge('tooltip').style.opacity = '0'
    e.gameActive = true
    player.perfectSet = true

    player.moneyBonusQueue.push({
        value: Math.min(Math.floor(player.money / 5), player.stats.player.interestCap),
        text: 'Interest'
    })

    if(player.itemsBoughtInCurrentShop === 0) {
        player.shopsSkipped++
    } else {
        player.shopsSkipped = 0
    }
    player.itemsBoughtInCurrentShop = 0

    doge('area').querySelectorAll('.portal').forEach(portal => {
        addStyles(portal, {
            width: '0px',
            height: '0px',
            border: '1px solid white'
        })

        setTimeout(() => {
            portal.remove()
            player.elem.style.scale = '1'
            doge('weapon').style.scale = '1'

            document.querySelectorAll('.mary').forEach(mary => {
                if(!mary.alive) {
                    mary.style.opacity = '1'
                    mary.weapon.style.opacity = '1'
                    mary.alive = true
                    mary.damage(-Infinity)

                    for(let i = 0; i < 10; i++) {
                        createParticle(
                            0,
                            [...mary.pos],
                            DeBread.randomNum(0,10),
                            1.1,
                            DeBread.randomNum(0,Math.PI*2,10),
                            16,
                            1.1,
                            50,
                            {
                                color: `#793a80`
                            }
                        )
                    }
                }
            })

            document.querySelectorAll('.piggy').forEach(piggy => {
                if(!piggy.alive) {
                    piggy.style.opacity = '1'
                    piggy.alive = true
                    piggy.health = 2
                    piggy.updateHealth()

                    for(let i = 0; i < 10; i++) {
                        createParticle(
                            0,
                            [...piggy.pos],
                            DeBread.randomNum(0,10),
                            1.1,
                            DeBread.randomNum(0,Math.PI*2,10),
                            16,
                            1.1,
                            50,
                            {
                                color: `rgb(255,255,100)`
                            }
                        )
                    }
                }
            })
        }, 1000);
    })

    createTimeout(() => {
        progressWave(true)
        player.lastWaveDate = e.gameUpdates
        player.autoWavesPaused = false
        player.inPortal = false
    }, 100);

    if(player.tutorial.stage === 21) {
        player.tutorial.goalValue++
        updateTutorialGoal()
    }
}

function getRandomItem(luckMod = 0) {
    let itemChosen = false
    while(!itemChosen) {
        let rarity = getWeightedChance([
            (55 + (player.stats.shop.luck+luckMod)) * player.shopWeightMults[0],
            (27 + 1.25*(player.stats.shop.luck+luckMod)) * player.shopWeightMults[1],
            (16 + 1.25*(player.stats.shop.luck+luckMod)) * player.shopWeightMults[2],
            (1.95 + 1.25*(player.stats.shop.luck+luckMod)) * player.shopWeightMults[3],
            (0.01 + 0.05*(player.stats.shop.luck+luckMod)) * player.shopWeightMults[4]
        ])

        const randomKey = Object.keys(upgrades[rarity])[DeBread.randomNum(0,Object.keys(upgrades[rarity]).length-1)]
        const randomItem = upgrades[rarity][randomKey]

        let meetsRequirement = true
        if(randomItem.requirement) {
            meetsRequirement = randomItem.requirement()
        }

        if(randomItem.unlockable) {
            meetsRequirement = saveData.stats.unlocked.items.includes(randomKey)
        }

        if(meetsRequirement) {
            return {data: randomItem, rarity: rarity, key: randomKey}
        }
    }
}

function claimRandomItems(amount) {
    for(let i = 0; i < amount; i++) {
        const randomItem = getRandomItem()
        player.itemsBought.push({
            data: randomItem.data,
            id: randomItem.key,
        })
        randomItem.data.apply()
    }
}

function getRandomConsumable(type) {
    let itemChosen = false
    while(!itemChosen) {
        let rarity = getWeightedChance([
            (55 + player.stats.shop.luck) * player.shopWeightMults[0],
            (27 + 1.25*player.stats.shop.luck) * player.shopWeightMults[1],
            (16 + 1.25*player.stats.shop.luck) * player.shopWeightMults[2],
            (1.95 + 1.25*player.stats.shop.luck) * player.shopWeightMults[3],
            (0.01 + 0.05*player.stats.shop.luck) * player.shopWeightMults[4]
        ])

        const randomKey = Object.keys(consumables[rarity])[DeBread.randomNum(0,Object.keys(consumables[rarity]).length-1)]
        const randomItem = consumables[rarity][randomKey]

        let meetsRequirement = true
        if(randomItem.requirement) {
            meetsRequirement = randomItem.requirement()
        }

        if(randomItem.unlockable) {
            meetsRequirement = saveData.stats.unlocked.consumables.includes(randomKey)
        }

        if(type) {
            meetsRequirement = randomItem.tags.includes(type)
        }

        if(meetsRequirement) {
            return {data: randomItem, rarity: rarity, key: randomKey}
        }
    }
}