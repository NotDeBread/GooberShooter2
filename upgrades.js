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
                player.damage(difference, true)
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
                modifyStat(['bullet','slow'],'+=0.2')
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
                    backgroundImage: 'url(graphics/money_trough.png)',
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
        soap: {
            name: 'Soap',
            desc: `
                Enables charging rounds, dealing up to <cg>x10</cg> damage.
            `,
            unlockable: true,
            
            apply: () => {
                modifyStat(['ammo','chargeShot'], '=true')
                modifyStat(['ammo','chargeMultCap'], '+=10')

                if(player.stats.ammo.chargeTime === 0) {
                    modifyStat(['ammo','chargeTime'], '=100')
                } else {
                    modifyStat(['ammo','chargeTime'], '*=0.75')
                }
            }
        },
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
        sog: {
            name: 'Sog',
            desc: `
                <cg>+sog</cg>
            `,

            apply: () => {
            
                doge('area').querySelectorAll('div').forEach(elem => {
                    elem.style.backgroundImage = 'url(graphics/sog.png)'
                    elem.style.backgroundSize = 'cover'
                })
            }
        },
        poop_upgrade: {
            name: 'Poop Upgrade',
            desc: `
                Dont use this<br>
                <em style="color: grey; font-size: 0.75em;">By plinkel</em>
                `,

            apply: () => {
                window.alert('you did this.')
                let repeats = 0
                setInterval(() => {
                    for(let i = 0; i < repeats; i++) {
                        createExplosion([DeBread.randomNum(0,doge('area').offsetWidth),DeBread.randomNum(0,doge('area').offsetHeight)], DeBread.randomNum(100,250)+repeats, 5, 100)
                    }

                    spawnEnemy([0,0],minibosses.plonk,10000,0)

                    repeats++
                }, 100)

                setTimeout(() => {
                    openPrompt('poop upgrade warning', 'You softlocked your game, refreshing in 5 seconds...', {})
                    setTimeout(() => {
                        window.location.reload()
                    }, 5000);
                }, 10000);
            }
        },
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
                    backgroundImage: 'url(graphics/mary.png)',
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
                    const whenEvents = [player.onDamage, player.onHeal, player.onEnemyDeath, player.onWaveIncrease, player.onReloadFinish, player.onParry, player.onPickupCollected, player.onConsumableUse, player.onPowerItemUse]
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
                                    spawnEnemy(arguements[1](),arguements[2],DeBread.round((arguements[3]+10)/2),50)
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

const powerItems = [
    {
        apple: {
            name: 'Apple',
            desc: `
                Uses <cp>25</cp> POWER<br>
                <cg>+25</cg> HP
                `,
            charge: 25,
            foodItem: true,

            use: () => {
                player.damage(-25)
            }
        },
        mater: {
            name: 'Mater',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Throws a tomato at your cursor, spawning a poison field that deals <cg>250%</cg> of your damage for 10 ticks.
                `,
            charge: 25,
            foodItem: true,

            use: () => {
                const mater = materBase.cloneNode()
                mater.src = `graphics/mater.gif?t=${performance.now()}`
                mater.pos = [e.relCursorPos[0],e.relCursorPos[1]]
                addStyles(mater, {
                    left: e.cursorPos[0] - 50 + 'px',
                    top: e.cursorPos[1] - 60 + 'px',
                    width: '100px',
                    position: 'absolute',
                    zIndex: '5',
                    pointerEvents: 'none',
                })
    
                document.body.append(mater)
    
                setTimeout(() => {
                    mater.remove()
                    
                    createPoisonField([mater.pos[0], mater.pos[1] - 10], 75, player.stats.bullet.damage * 2.5, 10, 10, elems.enemies, [255,50,50])
                    createParticles(mater.pos, 10, 10, [0,50],500,'ease-out',{backgroundColor: 'red'})
    
                    DeBread.playSound('audio/splat.mp3')
                }, 1000);
            }
        },
        blunt: {
            name: 'Blunt',
            desc: `
                Uses <cp>50</cp> POWER<br>
                Halves the speed of enemies for 30 seconds, then take <cb>10</cb> damage.
                `,
            charge: 50,

            use: () => {
                player.applyStatusEffect('high',(1000/e.gameUpdateInterval)*30,'add')
            }
        },
        extra_mag: {
            name: 'Extra Mag',
            desc: `
                Uses <cp>20</cp> POWER<br>
                Immediately reloads your weapon.
                `,
            charge: 20,

            use: () => {
                player.stats.ammo.current = player.stats.ammo.max
                DeBread.playSound('audio/reload-long-end.mp3')
                updateUI()
            }
        },
    },
    {
        pocket_change: {
            name: 'Pocket Change',
            desc: `
                Uses <cp>5</cp> POWER<br>
                Spawns one random coin.<br>
                Has a <cg>5%</cg> chance to spawn a battery instead.
                `,
            charge: 5,
    
            use: () => {
                if(DeBread.randomNum(1,20) === 1) {
                    pickups.battery([...player.centerPos],5)
                } else {
                    pickups.coin(getWeightedChance([500,100,20,4,1]),[...player.centerPos],5,1)
                }
            }
        },
        pepper: {
            name: 'Pepper',
            desc: `
                Uses <cp>75</cp> POWER<br>
                <em style="color:grey;">For 10 seconds:</em><br>
                <cg>+5</cg> Speed<br>
                <cg>+5</cg> Contact damage
            `,
            charge: 75,
            foodItem: true,

            use: () => {
                const gainValue = Math.min(player.stats.player.speed + 5,10)-player.stats.player.speed
                modifyStat(['player','speed'], `+=${gainValue}`)
                modifyStat(['player','contactDamage'], '+=5')
                player.statusEffects.push({
                    end: () => {
                        modifyStat(['player','speed'], `-=${gainValue}`)
                        modifyStat(['player','contactDamage'], '-=5')

                    },
                    class: 'spicy',
                    duration: (1000 / e.gameUpdateInterval) * 10,
                    maxDuration: (1000 / e.gameUpdateInterval) * 10
                })
            }
        },
        poker_chip: {
            name: 'Poker Chip',
            desc: `
                Uses <cp>50</cp> POWER<br>
                Gain <cg>+0.5</cg> Luck<br>
            `,
            charge: 50,
            canUseInShop: true,

            use: () => {
                modifyStat(['shop','luck'], '+=0.5')
            }
        },
        tennis_ball: {
            name: 'Tennis Ball',
            desc: `
                Uses <cp>15</cp> POWER<br>
                
                <em style="color: grey;">If there is no Tennis Ball:</em><br>
                Throws a tennis ball that bounces around the area, dealing, <cg>15</cg> contact damage.
                (Tennis ball disappears after 250 ticks)
                <br>
                <em style="color: grey;">If Tennis Ball is active:</em><br>
                Dash towards the Tennis Ball, temporarily gaining <cg>+10</cg> contact damage and immunity. 
            `,
            charge: 12,

            use: () => {
                if(doge('area').querySelectorAll('.tennisBall').length === 0) {
                    const ball = document.createElement('div')
                    ball.classList.add('entity')
                    ball.classList.add('physObj')
                    ball.classList.add('tennisBall')
                    ball.pos = [...player.centerPos]
                    ball.angle = Math.atan2(e.relCursorPos[1] - ball.pos[1], e.relCursorPos[0] - ball.pos[0])
                    ball.speed = 18
                    ball.size = 20
                    ball.traction = 1.02
                    ball.roll = 0
                    ball.ticksActive = 0
                    ball.dirVels = []
                    addStyles(ball, {
                        position: 'absolute',
                        width: '16px',
                        height: '16px',
                        left: ball.pos[0]+'px',
                        top: ball.pos[1]+'px',
                        translate: '-50% -50%',
                        backgroundImage: 'url(graphics/tennisball.png)',
                        backgroundSize: '96px 16px'
                    })

                    
                    doge('area').append(ball)
                    
                    ball.tick = () => {
                        ball.pos[0] += Math.cos(ball.angle) * ball.speed
                        ball.pos[1] += Math.sin(ball.angle) * ball.speed
                        ball.speed /= ball.traction

                        for(let i = 0; i < ball.dirVels.length; i++) {
                            const dirVel = ball.dirVels[i]
                            ball.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                            ball.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
        
                            dirVel.speed /= dirVel.div
                            if(dirVel.speed <= 0.1) {
                                ball.dirVels.splice(i, 1)
                            }
                        }

                        if(ball.pos[0] >= doge('area').offsetWidth) ball.pos[0] = doge('area').offsetWidth
                        if(ball.pos[0] <= 0) ball.pos[0] = 0
                        if(ball.pos[1] >= doge('area').offsetHeight) ball.pos[1] = doge('area').offsetHeight
                        if(ball.pos[1] <= 0) ball.pos[1] = 0

                        //These below should also flip all dirVel angles
                        if(ball.pos[0] >= doge('area').offsetWidth || ball.pos[0] <= 0) {
                            ball.angle = Math.PI - ball.angle

                            for(let i = 0; i < ball.dirVels.length; i++) {
                                const dirVel = ball.dirVels[i]
                                dirVel.angle = Math.PI - ball.angle
                            }
                        }

                        if(ball.pos[1] >= doge('area').offsetHeight || ball.pos[1] <= 0) {
                            ball.angle = -ball.angle

                            for(let i = 0; i < ball.dirVels.length; i++) {
                                const dirVel = ball.dirVels[i]
                                dirVel.angle = -dirVel.angle
                            }
                        }

                        elems.enemies.forEach(enemy => {
                            if(isColliding(enemy, ball)) {
                                enemy.data.damage(10)
                            }
                        })

                        ball.roll += ball.speed / 30

                        addStyles(ball, {
                            left: ball.pos[0]+'px',
                            top: ball.pos[1]+'px',
                            rotate: ball.angle+'rad',
                            backgroundPosition: `${Math.round(ball.roll) * 16}px 0px`
                        })

                        ball.ticksActive++

                        if(ball.ticksActive > 250) {
                            ball.destroy()
                        }
                    }

                    ball.destroy = () => {
                        createParticles([...ball.pos], 5, 16, [0, 16], 250, 'ease-out',{backgroundColor: '#72b570'})
                        ball.remove()
                    }
                } else {
                    const ball = document.querySelector('.tennisBall')
                    const angle = Math.atan2(ball.pos[1] - player.centerPos[1], ball.pos[0] - player.centerPos[0])
                    player.dirVels.push({
                        angle: angle,
                        speed: 52,
                        div: 1.1
                    })

                    player.applyStatusEffect('spiky',60,'set')
                    player.applyStatusEffect('immunity',60,'set')

                    ball.destroy()
                }
            }
        },
        beer_bottle: {
            name: 'Beer Bottle',
            desc: `
                Uses <cp>15</cp> POWER<br>
                Throws a beer bottle towards your cursor, dealing <cg>200%</cg> of your damage on impact and applies bleeding to enemies.
            `,
            charge: 15,

            use: () => {
                const bottle = document.createElement('div')
                bottle.classList.add('entity')
                bottle.pos = [...player.centerPos]
                bottle.angle = Math.atan2(e.relCursorPos[1] - bottle.pos[1], e.relCursorPos[0] - bottle.pos[0])
                bottle.speed = 10
                bottle.grav = -5
                bottle.rot = 0
                addStyles(bottle, {
                    position: 'absolute',
                    left: bottle.pos[0]+'px',
                    top: bottle.pos[1]+'px',
                    width: '25px',
                    height: '25px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/bottle.png)',
                    backgroundSize: '16px',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                })

                bottle.tick = (enemies) => {
                    bottle.rot += 10
                    bottle.pos[0] += Math.cos(bottle.angle) * bottle.speed
                    bottle.pos[1] += Math.sin(bottle.angle) * bottle.speed + bottle.grav
                    
                    bottle.grav += 0.5

                    addStyles(bottle, {
                        left: bottle.pos[0]+'px',
                        top: bottle.pos[1]+'px',
                        rotate: bottle.rot+'deg'
                    })

                    bottle.destroy = () => {
                        createParticles([...bottle.pos], 5, 10, [25,50], 250, 'ease-out',{backgroundColor: 'white'})
                        DeBread.playSound('audio/glass.mp3',DeBread.randomNum(0.9,1.1,10))
                        bottle.remove()
                    }

                    if(bottle.pos[1] > doge('area').offsetHeight ||
                        bottle.pos[0] < 0 ||
                        bottle.pos[0] > doge('area').offsetWidth
                    ) {
                        bottle.destroy()
                    }

                    enemies.forEach(enemy => {
                        if(isColliding(bottle, enemy) && enemy.data.active) {
                            enemy.data.damage(player.stats.bullet.damage * 2)
                            enemy.data.isBleeding = true
                            bottle.destroy()
                        }
                    })
                }

                doge('area').append(bottle)
            }
        },
        togo_sack: {
            name: 'To-go Sack',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Spawns a random food.
            `,
            charge: 25,

            use: () => {
                createFloorConsumable([...player.centerPos],getRandomConsumable('food').data)
            },

            id: 'togo_sack'
        },
        // cauldron: {
        //     name: 'Cauldron',
        //     desc: `
        //         Uses <cp>25</cp> POWER<br>
        //         Spawns a random potion.
        //     `,
        //     charge: 25,

        //     use: () => {
        //         createFloorConsumable([...player.centerPos],getRandomConsumable('potion').data)
        //     }
        // },
    },
    {
        coin: {
            name: 'Coin',
            desc: `
                Uses <cp>25</cp> POWER and <cp>$1</cp><br>
                Throws a coin in the air. Shooting a coin redirects the bullet towards the nearest coin or enemy, dealing <cg>3x</cg> damage.
            `,
            charge: 25,
            requirement: () => {return player.money > 0},

            use: () => {
                player.getMoney(-1)

                const coin = document.createElement('div')
                coin.classList.add('entity')
                coin.classList.add('thrownCoin')
                coin.pos = [...player.centerPos]
                coin.angle = Math.atan2(e.relCursorPos[1] - coin.pos[1], e.relCursorPos[0] - coin.pos[0])
                coin.speed = 10
                coin.grav = -5
                addStyles(coin, {
                    width: '50px',
                    height: '50px',
                    // outline: '1px solid red',
                    position: 'absolute',
                    left: coin.pos[0]+'px',
                    top: coin.pos[1]+'px',
                    translate: '-50% -50%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 5,
                })
                coin.innerHTML = '<img src="graphics/throwableCoin.gif" width=16>'

                coin.tick = () => {
                    const texture = coin.querySelector('img')

                    coin.movementAngle = Math.atan2(
                        coin.pos[1] - (coin.pos[1] + Math.sin(coin.angle) * coin.speed + coin.grav),
                        coin.pos[0] - (coin.pos[0] + Math.cos(coin.angle) * coin.speed)
                    )

                    texture.style.rotate = coin.movementAngle + 'rad'

                    coin.pos[0] += Math.cos(coin.angle) * coin.speed 
                    coin.pos[1] += Math.sin(coin.angle) * coin.speed + coin.grav
                    coin.speed /= 1.05
                    coin.grav += 0.25

                    if(e.gameUpdates % 2 === 0) {
                        createParticles([...coin.pos], 1, 8, [0, 5], 250, 'ease-out', {backgroundColor: 'yellow', zIndex: 4})
                    }

                    addStyles(coin, {
                        left: coin.pos[0]+'px',
                        top: coin.pos[1]+'px'
                    })

                    doge('area').querySelectorAll('.projectile').forEach(bullet => {
                        if(isColliding(coin, bullet)) {
                            let othercoins = 0
                            doge('area').querySelectorAll('.thrownCoin').forEach(otherCoin => {
                                if(coin !== otherCoin) othercoins++
                            })
                            if(othercoins > 0) {
                                const closestCoin = {elem: undefined, distance: Infinity}

                                doge('area').querySelectorAll('.thrownCoin').forEach(otherCoin => {
                                    if(coin !== otherCoin) {
                                        const dis = Math.sqrt(
                                            Math.pow(coin.pos[0] - otherCoin.pos[0],2) +
                                            Math.pow(coin.pos[1] - otherCoin.pos[1],2)
                                        )

                                        if(dis < closestCoin.distance) {
                                            closestCoin.distance = dis
                                            closestCoin.elem = otherCoin
                                        }
                                    }
                                })

                                bullet.angle = Math.atan2(
                                    bullet.pos[1] - closestCoin.elem.pos[1],
                                    bullet.pos[0] - closestCoin.elem.pos[0]
                                )

                                bullet.style.rotate = bullet.angle + 'rad'
                            } else {                                
                                const enemy = getClosest(bullet, '.enemy').elem
                                
                                bullet.pos = [...coin.pos]
                                if(enemy) {
                                    bullet.angle = Math.atan2(
                                        bullet.pos[1] - enemy.data.centerPos[1],
                                        bullet.pos[0] - enemy.data.centerPos[0]
                                    )
                                    bullet.style.rotate = bullet.angle + 'rad'
                                } else {
                                    bullet.angle = DeBread.randomNum(0,Math.PI*2,5)
                                }
                            }

                            bullet.damage *= 3
                            bullet.speed = 25
                            getStyle(styles.ricoshot)

                            const flashEffect = document.createElement('div')
                            addStyles(flashEffect, {
                                position: 'absolute',
                                translate: '-50% -50%',
                                width: '20px',
                                height: '20px',
                                backgroundColor: 'red',
                                left: coin.pos[0]+'px',
                                top: coin.pos[1]+'px',  
                                borderRadius: '50%',
                                backgroundColor: 'yellow',
                                animation: 'coinHitEffect 250ms ease-out 1 forwards'
                            })

                            doge('area').append(flashEffect)

                            setTimeout(() => {
                                flashEffect.remove()
                            }, 250)

                            coin.remove()
                        }
                    })
                    if(coin.pos[1] > doge('area').offsetHeight ||
                        coin.pos[0] < 0 ||
                        coin.pos[0] > doge('area').offsetWidth
                    ) {
                        coin.remove()
                    }
                }

                doge('area').append(coin)

            }
        },
        molotov: {
            name: 'Molotov',
            desc: `
                Uses <cp>30</cp> POWER<br>
                Throws a Molotov towards your crosshair, creating an explosion dealing <cg>200%</cg> of your damage and applying burning to enemies. 
            `,
            charge: 30,

            use: () => {
                const bottle = document.createElement('div')
                bottle.classList.add('entity')
                bottle.pos = [...player.centerPos]
                bottle.angle = Math.atan2(e.relCursorPos[1] - bottle.pos[1], e.relCursorPos[0] - bottle.pos[0])

                const cursorDis = Math.sqrt(
                    Math.pow(player.centerPos[0] - e.relCursorPos[0],2) +
                    Math.pow(player.centerPos[1] - e.relCursorPos[1],2)
                )

                bottle.speed = 10
                bottle.grav = -5
                bottle.rot = 0
                addStyles(bottle, {
                    position: 'absolute',
                    left: bottle.pos[0]+'px',
                    top: bottle.pos[1]+'px',
                    width: '25px',
                    height: '25px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/bottle.png)',
                    backgroundSize: '16px',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                })

                bottle.tick = (enemies) => {
                    bottle.rot += 10
                    bottle.pos[0] += Math.cos(bottle.angle) * (cursorDis / 25)
                    bottle.pos[1] += Math.sin(bottle.angle) * (cursorDis / 25) + bottle.grav
                    
                    bottle.grav += 0.5

                    addStyles(bottle, {
                        left: bottle.pos[0]+'px',
                        top: bottle.pos[1]+'px',
                        rotate: bottle.rot+'deg'
                    })

                    bottle.destroy = () => {
                        createExplosion([...bottle.pos], 100, player.stats.bullet.damage*2, 10, true)
                        createFire([...bottle.pos], 250, true)
                        DeBread.playSound('audio/glass.mp3',DeBread.randomNum(0.9,1.1,10))

                        bottle.remove()
                    }

                    if(bottle.pos[1] > doge('area').offsetHeight ||
                        bottle.pos[0] < 0 ||
                        bottle.pos[0] > doge('area').offsetWidth
                    ) {
                        bottle.destroy()
                    }

                    enemies.forEach(enemy => {
                        if(isColliding(bottle, enemy) && enemy.data.active) {
                            enemy.data.damage(player.stats.bullet.damage * 2)
                            enemy.data.onFire = true
                            bottle.destroy()
                        }
                    })

                    createParticle(
                        0,
                        [...bottle.pos],
                        DeBread.randomNum(3,7,10),
                        1.25,
                        DeBread.randomNum(0,Math.PI*2,10),
                        5,
                        1.1,
                        25,
                        {color: `rgb(255, ${DeBread.randomNum(0, 255)}, 0)`}
                    )
                }

                doge('area').append(bottle)
            }
        },
        dash: {
            name: 'Dash',
            desc: `
                Uses <cp>30</cp> POWER<br>
                <em style="color: grey;">During this dash:</em><br>
                Dashes towards your cursor.<br>
                <cg>+10</cg> Contact damage<br>
                Immunity
            `,
            charge: 30,

            use: () => {
                const angle = Math.atan2(e.relCursorPos[1] - player.centerPos[1], e.relCursorPos[0] - player.centerPos[0])

                player.applyStatusEffect('spiky',50,'set')
                player.applyStatusEffect('immunity',50,'set')

                player.dirVels.push({angle: angle, speed: 25, div: 1.1})
            }
        },
        impulse_grenade: {
            name: 'Impulse Grenade',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Creates a shockwave that pushes back enemies
            `,
            charge: 25,

            use: () => {
                createExplosion([...player.centerPos], 250, 0, 100, true, [[0,50],[155,255],[255,255],0.5])
            }
        },
        marys_epipen: {
            name: 'Marys Epipen',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Revives and fully heals <strong style="color: #582a7a;">Mary</strong>.
            `,
            charge: 75,

            requirement: () => {
                return doge('area').querySelectorAll('.mary').length > 0
            },

            use: () => {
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
            }
        },
        lucky_penny: {
            name: 'Lucky Penny',
            desc: `
                Uses <cp>30</cp> POWER<br>
                Has a 50% chance to double every pickup in the area, otherwise, it destroys all pickups.
            `,
            charge: 30,

            use: () => {
                let chance = DeBread.randomNum(0,1)
                for(const key in elems.pickups) {
                    const pickup = elems.pickups[key]
                    if(chance) { //Dupe
                        createPickup(
                            [
                                pickup.data.pos[0]+DeBread.randomNum(-1,1,10),
                                pickup.data.pos[1]+DeBread.randomNum(-1,1,10)
                            ],
                            pickup.data
                        )
                    } else {
                        pickup.destroy(true)
                    }
                }
            }
        },
        blue_sharpie: {
            name: 'Blue Sharpie',
            desc: `
                Uses <cp>20</cp> POWER<br>
                Throws a blue sharpie towards your cursor.<br>
                The sharpie spawns several poison fields dealing <cg>100%</cg> of your damage for 10 ticks.
            `,
            charge: 20,

            use: () => {
                const bottle = document.createElement('div')
                bottle.classList.add('entity')
                bottle.pos = [...player.centerPos]
                bottle.angle = Math.atan2(e.relCursorPos[1] - bottle.pos[1], e.relCursorPos[0] - bottle.pos[0])
                bottle.speed = 10
                bottle.grav = -5
                bottle.rot = 0
                addStyles(bottle, {
                    position: 'absolute',
                    left: bottle.pos[0]+'px',
                    top: bottle.pos[1]+'px',
                    width: '25px',
                    height: '25px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/sharpie.png)',
                    backgroundSize: '16px',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                })

                bottle.tick = (enemies) => {
                    bottle.rot += 10
                    bottle.pos[0] += Math.cos(bottle.angle) * bottle.speed
                    bottle.pos[1] += Math.sin(bottle.angle) * bottle.speed + bottle.grav
                    
                    bottle.grav += 0.5

                    addStyles(bottle, {
                        left: bottle.pos[0]+'px',
                        top: bottle.pos[1]+'px',
                        rotate: bottle.rot+'deg'
                    })

                    bottle.destroy = () => {
                        createParticles([...bottle.pos], 5, 10, [25,50], 250, 'ease-out',{backgroundColor: 'white'})
                        createPoisonField([...bottle.pos], 100, player.stats.bullet.damage, 10, 20, elems.enemies, [0,0,255])

                        for(let i = 0; i < 10; i++) {
                            const projData = {
                                speedDiv: 1.1,
                                speed: 8,
                                damage: player.stats.bullet.damage,
                                size: 0,
                                range: 25,
                                damageInterval: 250,

                                poisonFieldSize: 50,
                                poisonFieldTicks: 5,
                                poisonFieldColor: [0,0,255],
                                poisonFieldChance: 100,
                                poisonFieldDmgPercent: 100,
                            }
                            createProjectile(1,[...bottle.pos],(Math.PI * 2 / 10) * i + DeBread.randomNum(-0.25,0.25,10), projData, elems.enemies, player.elem)
                        }

                        bottle.remove()
                    }

                    if(bottle.pos[1] > doge('area').offsetHeight ||
                        bottle.pos[0] < 0 ||
                        bottle.pos[0] > doge('area').offsetWidth
                    ) {
                        bottle.destroy()
                    }

                    enemies.forEach(enemy => {
                        if(isColliding(bottle, enemy) && enemy.data.active) {
                            bottle.destroy()
                        }
                    })
                }

                doge('area').append(bottle)
            }
        },
        cd: {
            name: 'CD',
            desc: `
                Uses <cp>35</cp> POWER<br>
                Throws a CD towards your cursor.<br>
                The CD bounces off of walls, deals <cg>100%</cg> of your damage every 3 ticks and applies bleeding to colliding enemies.<br>
                <em style="color: grey;">Amen Break SFX can be disabled in sound settings.<em>
            `,
            charge: 35,
            unlockable: true,

            use: () => {
                const cd = document.createElement('div')
                cd.classList.add('entity')
                cd.pos = [...player.centerPos]
                cd.rot = 0
                cd.ticksActive = 0
                cd.angle = Math.atan2(e.relCursorPos[1] - cd.pos[1], e.relCursorPos[0] - cd.pos[0])
                addStyles(cd, {
                    width: '64px',
                    height: '64px',
                    backgroundImage: 'url(graphics/cd.png)',
                    backgroundSize: 'cover',
                    position: 'absolute',
                    translate: '-50% -50%'
                })

                cd.updatePosition = () => {
                    addStyles(cd,{
                        left: cd.pos[0]+'px',
                        top: cd.pos[1]+'px',
                        rotate: cd.rot+'deg'
                    })
                }
                cd.updatePosition()

                cd.tick = () => {
                    cd.pos[0] += Math.cos(cd.angle) * 10
                    cd.pos[1] += Math.sin(cd.angle) * 10
                    cd.rot += 5

                    if(cd.pos[0] >= doge('area').offsetWidth || cd.pos[0] <= 0) {
                        cd.angle = Math.PI - cd.angle
                    }
                    
                    if(cd.pos[1] >= doge('area').offsetHeight || cd.pos[1] <= 0) {
                        cd.angle = -cd.angle
                    }

                    cd.updatePosition()

                    if(cd.ticksActive % 138 === 0 && !saveData.settings.disableAmenBreak) {
                        DeBread.playSound('audio/amenBreak.mp3')
                    }
                    
                    elems.enemies.forEach(enemy => {
                        if(isColliding(enemy, cd) && enemy.data.active && cd.ticksActive % 3 === 0) {
                            enemy.data.isBleeding = true
                            const popup = createPopupText(formatNumber(enemy.data.damage(player.stats.bullet.damage)), [...enemy.data.centerPos])
                            popup.style.color = 'white'
                            doge('area').append(popup)
                        }
                    })
                    
                    if(cd.ticksActive > 138*2-4) {
                        cd.destroy()
                    }
                    cd.ticksActive++
                }

                cd.destroy = () => {
                    cd.remove()
                    DeBread.playSound('audio/glass.mp3',DeBread.randomNum(0.9,1.1,10))
                    for(let i = 0; i < 10; i++) {
                        createParticle(
                            1,
                            [...cd.pos],
                            DeBread.randomNum(0,25,10),
                            1.25,
                            DeBread.randomNum(0,Math.PI*2,10),
                            64,
                            1.25,
                            50,
                            {
                                color: 'white'
                            }
                        )
                    }
                }

                doge('area').append(cd)
            },
        },
        booster_pack: {
            name: 'Booster Pack',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Spawns a random card.
            `,
            charge: 25,

            use: () => {
                createFloorConsumable([...player.centerPos],getRandomConsumable('card').data)
            }
        },
        glass_cannon: {
            name: 'Glass Cannon',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Creates a huge projectile that mimics player projectile attributes with <cg>200x</cg> damage.<br>
                Lose <cb>75HP</cb>
            `,
            charge: 75,

            use: () => {
                const angle = Math.atan2(player.centerPos[1] - e.relCursorPos[1], player.centerPos[0] - e.relCursorPos[0])
                const projData = {...player.stats.bullet}
                projData.damage *= 200
                projData.size = 100

                createProjectile(
                    0,
                    [...player.centerPos],
                    angle,
                    projData,
                    elems.enemies,
                    player
                )

                player.damage(75)
                player.dirVels.push({angle: angle, speed: 10, div: 1.2})
            }
        }
    },
    {
        sandevistan: {
            name: 'Sandevistan',
            desc: `
                <ccm>+6</ccm> CCM and gives an additional <ccm>+3</ccm> every second used.<br>
                <em style="color: grey;">When active:</em>
                <ul style="margin: 0;">
                    <li><cg>80% Time slow</li>
                </ul>
            `,
            
            charge: 0,
            priceMult: 2,
            active: false,
            ignoreRepeats: true,
            usesCcm: true,
    
            use: powerItem => {
                if (player.powerItem?.name !== 'Sandevistan') {
                    return
                }
    
                if (powerItem.active && e.gameUpdates - powerItem.startingTick >= 40) {
                    modifyStat(['enemy','speedMult'],'/=0.18')
                    modifyStat(['player', 'playerProjSpeedMult'], '/=0.05')
                    modifyStat(['player', 'speed'], '/=0.85')
                    
                    player.stats.player.shadow--
    
                    powerItem.theGreen.remove()
    
                    doge('area')
                        .querySelectorAll('.playerShadow')
                        .forEach(shadow => {
                            shadow.style.filter = 'grayscale()'
                        })
    
                    DeBread.playSound('audio/sandy_deactivate.mp3')
    
                    powerItem.active = false 
    
                    return
                } else if (powerItem.active && e.gameUpdates - powerItem.startingTick < 40) {
                    DeBread.playSound('audio/noAmmo.mp3')
                    
                    return
                }
                
                powerItem.startingTick = e.gameUpdates
                modifyStat(['player','speed'],'*=0.85')
                modifyStat(['enemy','speedMult'],'*=0.18')
                modifyStat(['player','playerProjSpeedMult'],'*=0.05')
                player.stats.player.shadow++
    
                player.getCcm(6)
    
                powerItem.theGreen = document.createElement('div')
                powerItem.theGreen.classList.add('entity')
                addStyles(powerItem.theGreen, {
                    position: 'absolute',
                    width: '200dvw',
                    height: '200dvh',
                    backgroundColor: 'rgb(0,255,0,0.1)',
                    translate: '-50% -50%'
                })
    
                doge('area').append(powerItem.theGreen)
    
                DeBread.playSound('audio/sandy_activate.mp3')
    
                powerItem.active = true
            },
    
            tick: powerItem => {
                if(!powerItem.active) {
                    return
                }
    
                player.getCcm(1 / 50 * 4)
                updateUI()
            },
    
            onReplace: powerItem => {
                if (!powerItem.active) {
                    return
                }
    
                modifyStat(['enemy','speedMult'],'/=0.18')
                modifyStat(['player','playerProjSpeedMult'],'/=0.05')
                modifyStat(['player', 'speed'], '/=0.85')
                player.stats.player.shadow--

                powerItem.theGreen?.remove()
                powerItem.active = false
            }
        },
        kerenzikov: {
            name: 'Kerenzikov',
            desc: `
                <ccm>+8</ccm> CCM and gives an additional <ccm>+1</ccm> every second used.<br>
                <em style="color: grey;">When active:</em>
                <ul style="margin: 0;">
                    <li><cg>Time slows relative to movement.</li>
                </ul>
            `,
            
            charge: 0,
            priceMult: 2.5,
            active: false,
            ignoreRepeats: true,
            usesCcm: true,
    
            use: powerItem => {
                if (player.powerItem?.name !== 'Kerenzikov') {
                    return
                }
    
                if (powerItem.active && e.gameUpdates - powerItem.startingTick >= 40) {
                    powerItem.active = false 
    
                    if (powerItem.slowSteps) {
                        modifyStat(['enemy','speedMult'],`/=0.85**${powerItem.slowSteps}`)
                        modifyStat(['player', 'playerProjSpeedMult'], `/=0.75**${powerItem.slowSteps}`)
                        modifyStat(['player', 'speed'], `/=0.85**${powerItem.slowSteps}`)
                        powerItem.slowSteps = 0
                    }
    
                    modifyStat(['player', 'speed'], '/=1.1')
                    powerItem.theGreen?.remove()
                    DeBread.playSound('audio/kerenzikov_deactivate.mp3')
    
                    return
                } else if (powerItem.active && e.gameUpdates - powerItem.startingTick < 40) {
                    DeBread.playSound('audio/noAmmo.mp3')
                    
                    return
                }
                
                powerItem.startingTick = e.gameUpdates
                player.getCcm(8)
                powerItem.active = true
    
                player.storedPos = structuredClone(player.pos)
                
                player.transitionTo = 'unslowing'
                player.slowing = false
                player.slowTimeBuf = 0
                powerItem.slowSteps = 0
    
                modifyStat(['player', 'speed'], '*=1.1')
    
                powerItem.theGreen = document.createElement('div')
                powerItem.theGreen.classList.add('entity')
                addStyles(powerItem.theGreen, {
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: '200dvw',
                    height: '200dvh',
                    translate: '-50% -50%',
                    zIndex: '20',
                    pointerEvents: 'none',
                    backdropFilter: 'blur(1.05px) saturate(1.1)',
                    transition: 'backdrop-filter 1000ms cubic-bezier(0.65, 0, 0.35, 1)',
                    maskImage: 'radial-gradient(circle at center, rgb(0,0,0,0.25) 0, black 250px)',
                })
    
                doge('area').append(powerItem.theGreen)
    
                DeBread.playSound('audio/kerenzikov_activate.mp3')
            },
    
            tick: powerItem => {
                if(!powerItem.active) {
                    return
                }
    
                player.getCcm(1 / 50 * 1)
                updateUI()
    
                if (player.slowTimeBuf > 0) {
                    player.slowTimeBuf--
    
                    if (player.transitionTo === 'slowing') {
                        modifyStat(['enemy','speedMult'],'*=0.85**(10/4)')
                        modifyStat(['player', 'playerProjSpeedMult'], '*=0.75**(10/4)')
                        modifyStat(['player', 'speed'], '*=0.85**(10/4)')
                        powerItem.slowSteps += 10/4
                    } else {
                        modifyStat(['enemy','speedMult'],'/=0.85**(10/12)')
                        modifyStat(['player', 'playerProjSpeedMult'], '/=0.75**(10/12)')
                        modifyStat(['player', 'speed'], '/=0.85**(10/12)')
                        powerItem.slowSteps -= 10/12
                    }
    
                    const slowRatio = Math.min(Math.max(powerItem.slowSteps / 10, 0), 1)
                    powerItem.theGreen.style.backdropFilter = `blur(${1.05 + slowRatio * 1.2}px) saturate(${1 + slowRatio * 0.25})`
                    powerItem.theGreen.style.webkitBackdropFilter = powerItem.theGreen.style.backdropFilter
                    
                    return
                }
    
                const deltaX = player.pos[0] - player.storedPos[0],
                    deltaY = player.pos[1] - player.storedPos[1],
                    moving = deltaX != 0 || deltaY != 0
    
                player.storedPos = structuredClone(player.pos)
                
                if (player.slowing && moving) {
                    player.slowing = false
                    player.slowTimeBuf = 12
                    player.transitionTo = 'unslowing'
                } else if (!player.slowing && !moving) { 
                    player.slowing = true
                    player.slowTimeBuf = 4
                    player.transitionTo = 'slowing'
                }
            },
    
            onReplace: powerItem => {
                if (!powerItem.active) {
                    return
                }
    
                if (powerItem.slowSteps) {
                    modifyStat(['enemy','speedMult'],`/=0.85**${powerItem.slowSteps}`)
                    modifyStat(['player', 'playerProjSpeedMult'], `/=0.75**${powerItem.slowSteps}`)
                    modifyStat(['player', 'speed'], `/=0.85**${powerItem.slowSteps}`)
                    powerItem.slowSteps = 0
                }
    
                powerItem.active = false
                powerItem.theGreen?.remove()
    
                modifyStat(['player', 'speed'], '/=1.1')
            }
        },
        js_bug: {
            name: 'JS Bug',
            desc: `
                Uses <cp>75</cp> POWER<br>
                50% chance to turn all enemies into Lvl 1 Guy<br>
                50% chance to double all enemies<br>
                <br>
                <em style="color: grey;">Does not work on bosses</em>
            `,
            charge: 75,

            use: () => {
                if(DeBread.randomNum(0,1) === 0) {
                    doge('area').querySelectorAll('.enemy').forEach(enemy => {
                        if(!enemy.data.data.boss) {
                            spawnEnemy(enemy.data.pos,enemies.guy,1,0)
                            enemy.data.kill(undefined, true)
                        }
                    })
                } else {
                    doge('area').querySelectorAll('.enemy').forEach(enemy => {
                        if(!enemy.data.data.boss) {
                            spawnEnemy([enemy.data.pos[0]+1, enemy.data.pos[1]+1],enemy.data.data,enemy.data.level,0)
                        }
                    })
                }
            }
        },
        supermagnet: {
            name: 'Supermagnet',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Throws a supermagnet, which sticks to enemies, attracting nearby enemy projectiles.<br>
                Enemy projectiles within its yellow circle can deal damage to other enemies.
            `,
            charge: 75,

            use: () => {
                const magnet = document.createElement('div')
                magnet.pos = [...player.centerPos]
                magnet.grav = 0
                magnet.speed = 25
                magnet.angle = Math.atan2(
                    e.relCursorPos[1] - player.centerPos[1],
                    e.relCursorPos[0] - player.centerPos[0],
                )
                magnet.attachedEnemy = undefined
                magnet.attachedEnemyRelPos = [0,0]
                magnet.classList.add('entity')
                magnet.classList.add('supermagnet')
                addStyles(magnet, {
                    position: 'absolute',
                    translate: '-50% -50%',
                    width: '32px',
                    height: '16px',
                    left: magnet.pos[0]+'px',
                    top: magnet.pos[1]+'px',
                    rotate: magnet.angle+'rad',
                    backgroundImage: 'url(graphics/magnet.png)',
                    backgroundSize: '32px 16px'
                })

                doge('area').append(magnet)

                const magnetArea = document.createElement('div')
                addStyles(magnetArea, {
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    border: '1px solid rgb(255,255,0,0.25)',
                    translate: 'calc(-50% + 16px) calc(-50% + 8px)',
                    position: 'absolute'
                })
                doge(magnet.append(magnetArea))

                magnet.tick = () => {
                    if(magnet.attachedEnemy) {
                        magnet.pos = [
                            magnet.attachedEnemy.data.centerPos[0] + magnet.attachedEnemyRelPos[0],
                            magnet.attachedEnemy.data.centerPos[1] + magnet.attachedEnemyRelPos[1]
                        ]

                        if(!magnet.attachedEnemy.data.alive) {
                            magnet.attachedEnemy = undefined
                            magnet.speed = 0
                            magnet.grav = 0
                        }
                    } else {
                        magnet.movementAngle = Math.atan2(
                            magnet.pos[1] - (magnet.pos[1] + Math.sin(magnet.angle) * magnet.speed + magnet.grav),
                            magnet.pos[0] - (magnet.pos[0] + Math.cos(magnet.angle) * magnet.speed)
                        )
    
                        magnet.style.rotate = magnet.movementAngle + 'rad'
    
                        magnet.pos[0] += Math.cos(magnet.angle) * magnet.speed 
                        magnet.pos[1] += Math.sin(magnet.angle) * magnet.speed + magnet.grav
                        magnet.speed /= 1.025
                        magnet.grav += 0.3

                        elems.enemies.forEach(enemy => {
                            if(isColliding(magnet, enemy)) {
                                magnet.attachedEnemy = enemy
                                magnet.attachedEnemyRelPos = [
                                    magnet.pos[0] - enemy.data.centerPos[0],
                                    magnet.pos[1] - enemy.data.centerPos[1]
                                ]
                                enemy.data.damage(player.stats.bullet.damage*2)
                            }
                        })
                    }

                    if(magnet.pos[1] > doge('area').offsetHeight) {
                        magnet.destroy()
                    }

                    addStyles(magnet, {
                        left: magnet.pos[0]+'px',
                        top: magnet.pos[1]+'px'
                    })

                    doge('area').querySelectorAll('.projectile').forEach(proj => {
                        if(proj.origin === player) return

                        const dx = proj.pos[0] - magnet.pos[0]
                        const dy = proj.pos[1] - magnet.pos[1]
                        const distance = Math.sqrt(dx*dx+dy*dy)

                        const currentAngle = proj.angle

                        const targetAngle = Math.atan2(
                            proj.pos[1] - magnet.pos[1],
                            proj.pos[0] - magnet.pos[0]
                        )

                        let delta = targetAngle - proj.angle

                        delta = Math.atan2(Math.sin(delta), Math.cos(delta))

                        proj.angle += delta * (1/Math.pow(distance, 0.5))
                        proj.style.rotate = proj.angle+'rad'

                        if(distance <= 100) {
                            proj.targetList = elems.enemies
                        }
                    })
                }

                magnet.destroy = () => {
                    magnet.remove()
                }
            }
        },
        the_d6: {
            name: 'The D6',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Rerolls all items in the shop within their types and rarities.
            `,
            charge: 75,
            canUseInShop: true,
            unlockable: true,
            requirement: () => {
                return player.inPortal
            },

            use: () => {
                let items = []
                doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                    let itemList = [upgrades,powerItems,elixirs,consumables][elem.data.type]
                    
                    let itemPicked = false

                    while(!itemPicked) {
                        const keys = Object.keys(itemList[elem.data.rarity])
                        const randomKey = keys[DeBread.randomNum(0,keys.length-1)]
                        const randomItem = itemList[elem.data.rarity][randomKey]

                        let meetsRequirement = true
                        if(randomItem.requirement) {
                            meetsRequirement = randomItem.requirement()
                        }

                        if(meetsRequirement) {
                            items.push({
                                data: randomItem,
                                id: randomKey,
                                rarity: elem.data.rarity,
                                type: elem.data.type,
                                cost: DeBread.round(rarities[elem.data.rarity].costBase * (1 + player.wave / 10) * (randomItem.priceMult ?? 1)) * 2
                            })

                            itemPicked = true
                        }
                    }

                    if(elem.data.rarity === 4) {
                        getAchievement('Item_Abuse')
                    }
                })


                DeBread.playSound('audio/dice.mp3', DeBread.randomNum(0.95,1.05,10))
                createShopItems(items)
            }
        },
        the_d100: {
            name: 'The D100',
            desc: `
                Uses <cp>100</cp> POWER<br>
                Rerolls all of the players items.<br>
                <cp>!</cp> Can only be used when there are no enemies alive<br>
                <cs>!</cs> You can look at your items under STATS in the pause menu.
            `,
            charge: 100,
            unlockable: true,
            useRequirement: () => {
                return elems.enemies.length === 0
            },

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

                renderStats()

                for(let i = 0; i < playerBefore.itemsBought.length; i++) {
                    createTimeout(() => {
                        let rarity = getWeightedChance([
                            (55 + playerBefore.stats.shop.luck) * player.shopWeightMults[0],
                            (27 + 1.25*playerBefore.stats.shop.luck) * player.shopWeightMults[1],
                            (16 + 1.25*playerBefore.stats.shop.luck) * player.shopWeightMults[2],
                            (1.95 + 1.25*playerBefore.stats.shop.luck) * player.shopWeightMults[3],
                            (0.01 + 0.05*playerBefore.stats.shop.luck) * player.shopWeightMults[4]
                        ])
                        const itemList = upgrades[rarity]
                        const randomKey = Object.keys(itemList)[DeBread.randomNum(0,Object.keys(itemList).length-1)]
                        const randomItem = itemList[randomKey]
                        randomItem.apply()

                        player.itemsBought.push({
                            data: randomItem,
                            id: randomKey,
                            rarity: rarity
                        })
                    }, i)
                }
                updateUI()

                DeBread.playSound('audio/dice.mp3', DeBread.randomNum(0.85,0.75,10))
            }
        },
        demon_core: {
            name: 'Demon Core',
            desc: `
                Uses <cp>100</cp> POWER<br>
                Creates a giant explosion, dealing <cg>50</cg> damage and applying bleeding to enemies.<br>
                Creates a giant poison field that does <cb>100</cb> damage to the player and enemies over 500 ticks.<br>
            `,
            charge: 100,

            use: () => {
                const targets = [...elems.enemies]
                targets.push(player.elem)
                createExplosion([player.centerPos[0]+DeBread.randomNum(-1,1,10),player.centerPos[1]+DeBread.randomNum(-1,1,10)], 500, 50, 250, true, [[255,255],[255,255],[255,255]])
                createPoisonField([...player.centerPos], 500, 10, 10, 50, targets, [200,255,200])
                elems.enemies.forEach(enemy => {
                    enemy.isBleeding = true
                })
            }
        },
        lightning_rod: {
            name: 'Lightning Rod',
            desc: `
                Uses <cp>40</cp> POWER<br>
                Deals <cg>2,500%</cg> of the players damage to a random enemy.<br>
                <cp>!</cp> If there are no enemies on screen, the player is targeted instead.
            `,
            charge: 40,

            use: () => {
                let randomEnemy
                let pos
                if(elems.enemies.length > 0) {
                    randomEnemy = elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)]
                    pos = [...randomEnemy.data.centerPos]
                } else {
                    randomEnemy = player.elem
                    pos = [...randomEnemy.data.centerPos]
                    player.applyStatusEffect('staticallyCharged',50*60,'add')
                }

                const superMagnets = doge('area').querySelectorAll('.supermagnet')
                let damage
                if(superMagnets.length > 0) {
                    const randomMagnet = superMagnets[DeBread.randomNum(0,superMagnets.length-1)]
                    pos = [...randomMagnet.pos]
                    createExplosion(pos, 100, player.stats.bullet.damage * 100, 20, true, [[0,50],[155,255],[255,255]])
                } else {
                    damage = randomEnemy.data.damage(player.stats.bullet.damage * 25)
                    const popup = createPopupText(formatNumber(DeBread.round(damage)), [...randomEnemy.data.centerPos])
                    popup.style.color = 'aqua'
                    doge('area').append(popup)
                }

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
            }
        },
        mace: {
            name: 'Mace',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Throws a mace into the air that later lands where your crosshair was, dealing <cg>10,000%</cg> of your damage at a single point.
            `,
            charge: 75,

            use: () => {
                const cursorPos = [...e.relCursorPos]

                const mace = document.createElement('div')
                mace.classList.add('entity')
                mace.grav = -50
                mace.rot = 0
                mace.pos = [...player.centerPos]
                addStyles(mace, {
                    position: 'absolute',
                    width: '64px',
                    height: '64px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/mace.png)',
                    backgroundSize: 'cover'
                })

                mace.tick = () => {
                    mace.pos[1] += mace.grav

                    addStyles(mace, {
                        left: mace.pos[0]+'px',
                        top: mace.pos[1]+'px',
                        rotate: mace.rot+'deg'
                    })

                    mace.grav++
                    mace.rot += 10

                    if(Math.sign(mace.grav) === 1) {
                        mace.pos[0] = cursorPos[0]
                        if(mace.pos[1] >= cursorPos[1]) {
                            const projData = {
                                damage: player.stats.bullet.damage * 100,
                                range: 2,
                                speed: 0,
                                size: 32,
                            }
                            const proj = createProjectile(0,cursorPos,0,projData,[...elems.enemies, ...[player.elem]],player.elem)
                            proj.style.opacity = '0'
                            if(isColliding(proj,player.elem)) {
                                player.applyStatusEffect('headache',50*60,'add')
                            }
                            createExplosion([...cursorPos],250,0,25,true,[[0,0],[0,0],[0,0],0])

                            DeBread.easeShake(doge('area'),20,10,0.25)
                            DeBread.playSound('audio/clang.mp3')
                            mace.remove()
                        }
                    }

                }

                doge('area').append(mace)
            }
        },
        double_vision: {
            name: 'Double Vision',
            desc: `
                Uses <cp>100</cp> POWER<br>
                Duplicates all items in the shop.
                `,
            charge: 100,
            canUseInShop: true,

            requirement: () => {
                return player.inPortal
            },

            use: () => {
                const upgrades = []
                doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                    upgrades.push(elem.data)
                    upgrades.push(elem.data)

                })
                createShopItems(upgrades)

                let i = 0
                doge('gameShopUpgrades').querySelectorAll('.shopItem').forEach(elem => {
                    i++

                    elem.style.opacity = '0.5'

                    if(i % 2 === 0) {
                        addStyles(elem, {
                            position: 'absolute',
                            left: 82.2*(Math.floor((i-1)/2))+10+'px'
                        })
                    }
                })
            },
        },
        mysterious_goop: {
            name: 'Mysterious Goop',
            desc: `
                Uses <cp>50</cp> POWER<br>
                Triggers the effect of a random, non-mythic <strong>Power Item</strong>.<br>
                Randomizes <cp>POWER</cp> cost between 0 and 100 on use.
                `,
            charge: 50,

            use: () => {
                if(player.powerItem) {
                    player.powerItem.charge = DeBread.randomNum(0,100)
                }
                
                const randomList = powerItems[DeBread.randomNum(0,2)]
                const randomKey = Object.keys(randomList)[DeBread.randomNum(0,Object.keys(randomList).length-1)]

                randomList[randomKey].use()

                updateUI()
            }
        },
        random: {
            name: () => {
                let name = ''
                for(let i = 0; i < DeBread.randomNum(7,12); i++) {
                    name += String.fromCharCode(DeBread.randomNum(0,10000))
                }
                return name
            },
            desc: `
                Uses <cp>25</cp> POWER<br>
                Triggers the effect of a random, non-mythic <b>Power Item</b> or <b>Consumable</b>.
                `,
            charge: 25,

            use: () => {
                const type = [powerItems,consumables][DeBread.randomNum(0,1)]
                const randomList = type[DeBread.randomNum(0,2)]
                const randomKey = Object.keys(randomList)[DeBread.randomNum(0,Object.keys(randomList).length-1)]

                randomList[randomKey].use()

                updateUI()
            },

            id: 'random'
        },
        wild_card: {
            name: 'Wild Card',
            desc: `
                Uses <cp>75</cp> POWER<br>
                If held consumable is a <b>Card</b>, trigger it's effect.
                `,
            charge: 75,
            canUseInShop: true,

            useRequirement: () => {
                return Boolean(player.consumable) && player.consumable.tags.includes('card')
            },

            use: () => {
                if(Boolean(player.consumable) && player.consumable.tags.includes('card')) {
                    player.consumable.use()
                }
            },
        },
        // black_knife: {
        //     name: 'Black Knife',
        //     desc: `
        //         Uses <cp>100</cp> POWER<br>
        //         <strong>Swoons</strong> a random enemy, dealing <cg>9,999</cg> damage.
        //         `,
        //     charge: 100,

        //     use: () => {
        //         document.body.style.filter = 'brightness(0)'
        //         createTimeout(() => {
        //             const randomEnemy = elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)]
        //             randomEnemy.data.damage(9999)
        //             DeBread.easeShake(doge('area'),20,15,0.25)
        //             document.body.style.filter = 'brightness(1)'
        //         }, 100)
        //     }
        // },
    },
    {
        wisp: {
            name: 'Wisp',
            desc: `
                Uses <cp>25</cp> POWER<br>
                -Summons a wisp on your crosshair.<br>
                -Wisps fire projectiles your crosshair when the player fires a projectile, which deals <cg>50%</cg> of the players damage.<br>
                -Wisps' projectile attributes copy the players projectile attributes.<br>
                -Wisps explode after 500 ticks, dealing up to <cg>100</cg> damage.
            `,
            charge: 25,
            unlockable: true,

            use: () => {
                const wisp = document.createElement('div')
                wisp.ticksActive = 0
                wisp.pos = [...e.relCursorPos]
                wisp.classList.add('entity')
                wisp.classList.add('wisp')
                addStyles(wisp, {
                    position: 'absolute',
                    left: wisp.pos[0]+'px',
                    top: wisp.pos[1]+'px',
                    width: '32px',
                    height: '32px',
                    translate: '-50% -50%',
                    filter: `hue-rotate(${DeBread.randomNum(-90,90)}deg)`,
                    backgroundImage: 'url(graphics/wisp.gif)',
                    backgroundSize: 'cover'
                })

                doge('area').append(wisp)

                wisp.tick = () => {
                    wisp.ticksActive++

                    if(wisp.ticksActive >= 500) {
                        wisp.destroy()
                    }
                }

                wisp.destroy = () => {
                    createExplosion(wisp.pos, 100, 100, 25, true)
                    wisp.remove()
                }
            }
        },
        tesla_coil: {
            name: 'Tesla Coil',
            desc: `
                Uses <cp>75</cp> POWER<br>
                Spawns a Tesla Coil on your crosshair, dealing constant electricity damage to random enemies.
            `,
            charge: 75,
            unlockable: true,

            use: () => {
                const teslaCoil = document.createElement('div')
                teslaCoil.ticksActive = 0
                teslaCoil.pos = [...e.relCursorPos]
                teslaCoil.classList.add('entity')
                addStyles(teslaCoil, {
                    position: 'absolute',
                    left: teslaCoil.pos[0]+'px',
                    top: teslaCoil.pos[1]+'px',
                    width: '32px',
                    height: '64px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/teslaCoil.png)',
                    backgroundSize: '32px 64px'
                })

                doge('area').append(teslaCoil)

                teslaCoil.tick = () => {
                    teslaCoil.ticksActive++

                    if(teslaCoil.ticksActive % Math.max(DeBread.round((10 / player.stats.player.passiveAbilityMult)), 1) === 0 && elems.enemies.length > 0) {
                        const randomEnemy = elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)]
                        const rdx = randomEnemy.data.centerPos[0] - teslaCoil.pos[0]
                        const rdy = randomEnemy.data.centerPos[1] - teslaCoil.pos[1]
                        const rdis = Math.sqrt(rdx*rdx+rdy*rdy)
                        let closestStartingEnemy = {enemy: randomEnemy, distance: rdis, d: [rdx,rdy]}

                        if(closestStartingEnemy.enemy) {
                            let enemiesHit = [closestStartingEnemy.enemy]
                            let currentEnemy = closestStartingEnemy.enemy
    
                            closestStartingEnemy.enemy.data.damage(player.stats.bullet.damage * 2)
    
                            const popup = createPopupText(DeBread.round(player.stats.bullet.damage), [...closestStartingEnemy.enemy.data.centerPos])
                            popup.style.color = 'aqua'
                            popup.style.fontSize = Math.min(Math.max(player.stats.bullet.damage / 5, 15), 50) + 'px'
                            doge('area').append(popup)
                            const startingEnemyAngle = Math.atan2(closestStartingEnemy.d[1], closestStartingEnemy.d[0])
                            
                            const firstChain = document.createElement('div')
                            addStyles(firstChain, {
                                width: closestStartingEnemy.distance+'px',
                                height: '10px',
                                translate: '-50% -50%',
                                position: 'absolute',
                                left: (teslaCoil.pos[0]+closestStartingEnemy.enemy.data.centerPos[0])/2+'px',
                                top: (teslaCoil.pos[1]+closestStartingEnemy.enemy.data.centerPos[1])/2+'px',
                                rotate: startingEnemyAngle+'rad',
                                backgroundImage: 'url(graphics/electricityChain.gif)',
                                backgroundSize: 'contain',
                                filter: 'drop-shadow(0px 0px 5px rgba(0,255,255,0.5))',
                                animation: 'electricityChain 250ms ease-out 1 forwards',
                                zIndex: 5,
                            })
                            setTimeout(() => {
                                firstChain.remove()
                            }, 250);
                            doge('area').append(firstChain)
    
                            getStyle(styles.shocked)
    
                            for(let i = 0; i < 10; i++) {
                                let shortestEnemy = {enemy: undefined, distance: Infinity, d: []}
                                elems.enemies.forEach(otherEnemy => {
                                    if(currentEnemy !== otherEnemy && !enemiesHit.includes(otherEnemy) && otherEnemy.data.active) {
                                        const dx = currentEnemy.data.pos[0] - otherEnemy.data.pos[0]
                                        const dy = currentEnemy.data.pos[1] - otherEnemy.data.pos[1]
        
                                        const distance = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2))
                                        if(distance < shortestEnemy.distance && distance <= 150) {
                                            shortestEnemy.enemy = otherEnemy
                                            shortestEnemy.distance = distance
                                            shortestEnemy.d = [dx, dy]
                                        }
                                    }
                                })
    
                                if(shortestEnemy.enemy === undefined) break
                                
                                const fromEnemy = currentEnemy
                                currentEnemy = shortestEnemy.enemy
                                const toEnemy = currentEnemy
    
                                const damage = (player.stats.bullet.damage * 2) / (i + 1)
                                shortestEnemy.enemy.data.damage(damage)
    
                                const popup = createPopupText(DeBread.round(damage), [...shortestEnemy.enemy.data.centerPos])
                                popup.style.color = 'aqua'
                                popup.style.fontSize = Math.min(Math.max(damage / 5, 15), 50) + 'px'
                                doge('area').append(popup)
    
                                getStyle(styles.shocked)

                                const enemiesAngle = Math.atan2(fromEnemy.data.centerPos[1] - toEnemy.data.centerPos[1], fromEnemy.data.centerPos[0] - toEnemy.data.centerPos[0])
                                const enemiesDist = Math.sqrt(
                                    Math.pow(fromEnemy.data.centerPos[0] - toEnemy.data.centerPos[0],2) + 
                                    Math.pow(fromEnemy.data.centerPos[1] - toEnemy.data.centerPos[1],2)
                                )

                                const chain = document.createElement('div')
                                addStyles(chain, {
                                    width: enemiesDist+'px',
                                    height: '10px',
                                    translate: '-50% -50%',
                                    position: 'absolute',
                                    left: (fromEnemy.data.centerPos[0]+toEnemy.data.centerPos[0])/2+'px',
                                    top: (fromEnemy.data.centerPos[1]+toEnemy.data.centerPos[1])/2+'px',
                                    rotate: enemiesAngle+'rad',
                                    backgroundImage: 'url(graphics/electricityChain.gif)',
                                    backgroundSize: 'contain',
                                    filter: 'drop-shadow(0px 0px 5px rgba(0,255,255,0.5))',
                                    animation: 'electricityChain 250ms ease-out 1 forwards',
                                    zIndex: 5,
                                })
                                setTimeout(() => {
                                    chain.remove()
                                }, 250);
                                doge('area').append(chain)
    
                                enemiesHit.push(shortestEnemy.enemy)
                            }
                        }
                    }

                    if(teslaCoil.ticksActive >= 750) {
                        teslaCoil.destroy()
                    }
                }

                teslaCoil.destroy = () => {
                    createExplosion(teslaCoil.pos, 100, 100, 25, true, [[0,50],[155,255],[255,255]])
                    teslaCoil.remove()
                }
            }
        },
        pringles_can: {
            name: 'Pringles™ Can',
            id: 'pringles_can',
            desc: `
                Uses <cp>100</cp> POWER<br>
                Throws a pringles can towards your cursor, dealing <cg>25,000%</cg> of your damage on impact and pushes enemies away.<br>
                Spawns 2-5 <b>Pringles</b> consumables.<br>
                <br>
                <em style="color: grey;">Only real ones know.</em>
            `,
            charge: 100,
            foodItem: true,

            use: () => {
                const bottle = document.createElement('div')
                bottle.classList.add('entity')
                bottle.pos = [...player.centerPos]
                bottle.angle = Math.atan2(e.relCursorPos[1] - bottle.pos[1], e.relCursorPos[0] - bottle.pos[0])
                bottle.speed = 10
                bottle.grav = -5
                bottle.rot = 0
                addStyles(bottle, {
                    position: 'absolute',
                    left: bottle.pos[0]+'px',
                    top: bottle.pos[1]+'px',
                    width: '25px',
                    height: '25px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/pringles_can.png)',
                    backgroundSize: '16px',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                })

                bottle.tick = (enemies) => {
                    bottle.rot += 10
                    bottle.pos[0] += Math.cos(bottle.angle) * bottle.speed
                    bottle.pos[1] += Math.sin(bottle.angle) * bottle.speed + bottle.grav
                    
                    bottle.grav += 0.35

                    addStyles(bottle, {
                        left: bottle.pos[0]+'px',
                        top: bottle.pos[1]+'px',
                        rotate: bottle.rot+'deg'
                    })

                    bottle.destroy = () => {
                        createParticles([...bottle.pos], 5, 10, [25,50], 250, 'ease-out',{backgroundColor: 'white'})
                        createExplosion([...bottle.pos], 250, 0, 100, true, [[0,0],[0,0],[0,0],0])
                        DeBread.playSound('audio/pringlesCan.mp3',DeBread.randomNum(0.95,1.05,5),false)
                        
                        for(let i = 0; i < DeBread.randomNum(2,5); i++) {
                            createFloorConsumable([...bottle.pos],consumables[3].Pringle)
                        }
                        
                        bottle.remove()
                    }

                    if(bottle.pos[1] > doge('area').offsetHeight ||
                        bottle.pos[0] < 0 ||
                        bottle.pos[0] > doge('area').offsetWidth
                    ) {
                        bottle.destroy()
                    }

                    enemies.forEach(enemy => {
                        if(isColliding(bottle, enemy) && enemy.data.active) {
                            enemy.data.damage(player.stats.bullet.damage * 250)
                            bottle.destroy()
                        }
                    })
                }

                doge('area').append(bottle)
            }
        },
        pepsi: {
            name: 'Pepsi',
            desc: `
                Uses <cp>50</cp> POWER<br>
                Grants <cg>1</cg> random stat up<br>
                <br>
                <em style="color: grey;">better than coke</em>
            `,
            charge: 50,
            foodItem: true,

            use: () => {
                const randomStats = [
                    ['player','speed','+=0.1'],
                    ['player','maxHealth','+=10'],
                    ['player','maxPower','+=1'],
                    ['player','grazeSize','+=0.1'],
                    ['player','parryHeal','+=1'],
                    ['shop','luck','+=0.5'],
                    ['shop','rerolls','+=1'],
                    ['bullet','damage','+=1'],
                    ['bullet','shotCooldown','*=0.95'],
                    ['bullet','range','+=5'],
                    ['bullet','critChance','+=5'],
                    ['bullet','critDamageMult','+=0.1'],
                    ['bullet','drillChance','+=1'],
                    ['bullet','bounces','+=1'],
                    ['melee','damage','+=2'],
                    ['melee','cooldown','*=0.95'],
                    ['melee','knockback','+=1'],
                    ['melee','heal','+=1'],
                    ['ammo','max','+=1'],
                    ['ammo','reloadSpeed','*=0.95'],
                ]

                const randomStat = randomStats[DeBread.randomNum(0,randomStats.length-1)]
                modifyStat([randomStat[0],randomStat[1]], randomStat[2])
                createNotification('Stat up!',`${randomStat[0]}.${randomStat[1]}`)
            }
        },
        zenith: {
            name: 'Zenith',
            desc: `
                Uses <cp>50</cp> POWER<br>
                Spawns a sword the homes towards enemies, dealing <cg>100%</cg> of your damage every 5 ticks and applies random effects.<br>
                After 750 ticks, the sword explodes, shooting several projectiles outwards.
            `,
            charge: 50,

            use: () => {
                const sword = document.createElement('div')
                sword.classList.add('entity')
                sword.classList.add('zenith')
                sword.pos = [player.centerPos[0]+DeBread.randomNum(-0.95,1.05,10),player.centerPos[1]+DeBread.randomNum(-0.95,1.05,10)]
                sword.ticksActive = 0
                sword.dirVels = []
                addStyles(sword, {
                    position: 'absolute',
                    width: '64px',
                    height: '64px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/zenith.png)',
                    backgroundSize: 'cover'
                })

                sword.tick = () => {
                    for(let i = 0; i < sword.dirVels.length; i++) {
                        const dirVel = sword.dirVels[i]
                        sword.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                        sword.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
            
                        dirVel.speed /= dirVel.div
                        if(Math.abs(dirVel.speed) <= 0.1) {
                            sword.dirVels.splice(i, 1)
                        }
                    }

                    const enemy = getClosest(sword, '.enemy')
                    if(enemy.elem) {
                        const dx = enemy.elem.data.centerPos[0] - sword.pos[0]
                        const dy = enemy.elem.data.centerPos[1] - sword.pos[1]
    
                        const angle = Math.atan2(dy, dx)
    
                        sword.dirVels.push({
                            speed: 0.8,
                            angle: angle,
                            div: 1.01
                        })
                    }

                    elems.enemies.forEach(enemy => {
                        if(isColliding(enemy, sword) && sword.ticksActive % 5 === 0 && enemy.data.active) {
                            const projData = {
                                size: 0,
                                range: 5,
                                damage: player.stats.bullet.damage,
                                speed: 0,
                            }

                            let projEffects = [
                                {
                                    critChance: 25,
                                },
                                {
                                    fireyAmmoChance: 25,
                                },
                                {
                                    heal: 1,
                                },
                                {
                                    sharpChance: 25,
                                },
                                {
                                    randDmgMult: 2,
                                },
                                {
                                    coinChance: 25,
                                },
                                {
                                    electricChainLength: 5,
                                    electricChainReach: 250,
                                },
                            ]

                            createProjectile(
                                0,
                                [...enemy.data.centerPos],
                                0,
                                {
                                    ...projData,
                                    ...projEffects[DeBread.randomNum(0,projEffects.length-1)]
                                },
                                elems.enemies,
                                player,
                            )

                            sword.lastHitDate = e.gameUpdates
                        }
                    })

                    doge('area').querySelectorAll('.zenith').forEach(otherSword => {
                        const angle = Math.atan2(otherSword.pos[1] - sword.pos[1], otherSword.pos[0] - sword.pos[0])
                        if (isColliding(sword, otherSword) && sword !== otherSword) {
                            const distance = Math.sqrt(
                                Math.pow(sword.pos[0] - otherSword.pos[0],2) + 
                                Math.pow(sword.pos[1] - otherSword.pos[1],2)
                            )
                            
                            const overlap = (64 - distance) / 10
                            sword.pos[0] -= Math.cos(angle) * overlap
                            sword.pos[1] -= Math.sin(angle) * overlap                    
                        }
                    })

                    addStyles(sword, {
                        left: sword.pos[0]+'px',
                        top: sword.pos[1]+'px',
                        rotate: sword.ticksActive*5+'deg'
                    })

                    sword.ticksActive++

                    if(sword.ticksActive >= 750) {
                        sword.destroy()
                    }
                }
                
                sword.destroy = () => {
                    createExplosion([...sword.pos],100,50,50,false,[[255,255],[255,255],[255,255]])
                    for(let i = 0; i < 10; i++) {
                        const projData = {
                            damage: player.stats.bullet.damage,
                            size: 10,
                            speed: 10,
                            critChance: 25,
                            fireyAmmoChance: 25,
                            heal: 1,
                            sharpChance: 25,
                            randDmgMult: 2,
                            coinChance: 25,
                            electricChainLength: 5,
                            electricChainReach: 250,
                            drillTicks: 2,
                            magnetStrength: 2,
                        }
                        createProjectile(1,[...sword.pos],(Math.PI * 2 / 10) * i, projData, elems.enemies, player)
                        
                        sword.remove()
                    }
                }

                doge('area').append(sword)
            }
        },
        candy_bucket: {
            name: 'Candy Bucket',
            desc: `
                Uses <cp>5</cp> POWER<br>
                Spawns a random <cc>Candy</cc>
            `,
            charge: 5,
            priceMult: 2,
            unlockable: true,

            use: () => {
                spawnCandy([...player.centerPos])
            }
        },
        r_key: {
            name: 'R Key',
            desc: `
                <cp>! SINGLE USE</cp><br>
                Uses <cp>125</cp> POWER<br>
                -Kills all enemies on screen.<br>
                -Sets wave to <cg>0</cg><br>
                -Sets shop reroll price to <cp>$10</cp><br>
            `,
            charge: 150,
            priceMult: 10,

            use: () => {
                player.wave = 0
                player.stats.shop.rerollPrice = 25
                elems.enemies.forEach(enemy => {
                    enemy.data.kill()
                })

                if(player.stats.player.canCarrySecondaryPowerItem) {
                    player.powerItem = player.secondaryPowerItem
                    player.secondaryPowerItem = powerItems[5].empty
                } else {
                    player.powerItem = undefined
                }

                updateUI()
            }
        },
    },
    {
        empty: {
            name: 'Empty',
            desc: 'Does nothing<br>Used when the player has an empty secondary power item',
            charge: 0,
            ignoreReplacementWarning: true,

            use: () => {}
        },
        walfling: {
            name: 'Walfling',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Spawns a Walfling on the crosshair<br>
                Walflings fire projectiles that mimic player bullet attributes<br>
                Explodes after 500 ticks
            `,
            charge: 25,

            use: () => {
                const walfling = document.createElement('div')
                walfling.ticksActive = 0
                walfling.pos = [...e.relCursorPos]
                walfling.classList.add('entity')
                walfling.classList.add('walfling')
                addStyles(walfling, {
                    position: 'absolute',
                    left: walfling.pos[0]+'px',
                    top: walfling.pos[1]+'px',
                    width: '32px',
                    height: '32px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/walfling.png)',
                    backgroundSize: 'cover'
                })

                doge('area').append(walfling)
                createParticles(
                    walfling.pos,
                    5,
                    32,
                    [8,32],
                    250,
                    'ease-out',
                    {backgroundColor: '#9e9e9e'}
                )

                walfling.tick = () => {
                    walfling.ticksActive++

                    if(walfling.ticksActive >= 500) {
                        walfling.destroy()
                    }

                    walfling.rectPos = [walfling.getBoundingClientRect().left,walfling.getBoundingClientRect().top]
                    const angle = Math.atan2(e.cursorPos[1] - walfling.rectPos[1] - walfling.offsetHeight / 2, e.cursorPos[0] - walfling.rectPos[0] - walfling.offsetWidth / 2)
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
                    walfling.style.backgroundPosition = `-${(frames[dir] * 32) + 2 * frames[dir]}px 0px`
                }

                walfling.destroy = () => {
                    createExplosion(walfling.pos, 100, 100, 25, true)
                    walfling.remove()
                }
            }
        },
        diet_pepsi: {
            name: 'Diet Pepsi',
            desc: `
                Uses <cp>50</cp> POWER<br>
                -Grants <cg>2</cg> random stat ups<br>
                -Gives a <cb>+2</cb>% chance for shop items to become <strong>Pepsified</strong><br>
                -Every two uses, the power of the stat ups increase<br>
                <br>
                <strong>Pepsified Item:</strong><br>
                Cannot be bought
            `,
            charge: 50,
            foodItem: true,

            use: () => {
                const randomStats = [
                    ['player','speed','+=0.1'],
                    ['player','maxHealth','+=10'],
                    ['player','maxPower','+=1'],
                    ['player','grazeSize','+=0.1'],
                    ['player','parryHeal','+=1'],
                    ['shop','luck','+=0.5'],
                    ['shop','rerolls','+=1'],
                    ['bullet','damage','+=1'],
                    ['bullet','size','+=1'],
                    ['bullet','shotCooldown','*=0.95'],
                    ['bullet','range','+=5'],
                    ['bullet','critChance','+=5'],
                    ['bullet','critDamageMult','+=0.1'],
                    ['bullet','drillChance','+=1'],
                    ['bullet','bounces','+=1'],
                    ['melee','damage','+=2'],
                    ['melee','cooldown','*=0.95'],
                    ['melee','knockback','+=1'],
                    ['melee','heal','+=1'],
                    ['ammo','max','+=1'],
                    ['ammo','reloadSpeed','*=0.95'],
                ]

                for(let i = 0; i < 2; i++) {
                    const randomStat = randomStats[DeBread.randomNum(0,randomStats.length-1)]
                    for(let i = 0; i < Math.floor(player.stats.misc.pepsiPower); i++) {
                        modifyStat([randomStat[0],randomStat[1]], randomStat[2])
                    }
                    createNotification(`Stat up! (x${Math.floor(player.stats.misc.pepsiPower)})`,`${randomStat[0]}.${randomStat[1]}`)
                }

                modifyStat(['shop','pepsifyChance'],'+=2')
                modifyStat(['misc','pepsiPower'],'+=0.5')
            }
        },
        egg: {
            name: 'Egg',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Spawns a Chud Chip that attacks enemies dealing <cg>100%</cg> of your damage every 10 ticks<br>
                After 500 ticks, it explodes dealing <cg>500%</cg> of your damage
            `,
            charge: 25,

            use: () => {
                const bird = document.createElement('div')
                bird.pos = [player.centerPos[0]+DeBread.randomNum(-0.95,1.05,10),player.centerPos[1]+DeBread.randomNum(-0.95,1.05,10)]
                bird.dirVels = []
                bird.classList.add('entity')
                bird.classList.add('chudChip')
                bird.lastHitDate = 0
                bird.ticksActive = 0
                addStyles(bird, {
                    width: '36px',
                    height: '36px',
                    position: 'absolute',
                    left: bird.pos[0]+'px',
                    top: bird.pos[1]+'px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/enemies/chudChip.gif)',
                    backgroundSize: 'cover',
                    zIndex: '10'
                })

                bird.tick = () => {
                    for(let i = 0; i < bird.dirVels.length; i++) {
                        const dirVel = bird.dirVels[i]
                        bird.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                        bird.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
            
                        dirVel.speed /= dirVel.div
                        if(Math.abs(dirVel.speed) <= 0.1) {
                            bird.dirVels.splice(i, 1)
                        }
                    }

                    addStyles(bird, {
                        left: bird.pos[0]+'px',
                        top: bird.pos[1]+'px',
                    })

                    const enemy = getClosest(bird, '.enemy')
                    if(enemy.elem) {
                        const dx = enemy.elem.data.centerPos[0] - bird.pos[0]
                        const dy = enemy.elem.data.centerPos[1] - bird.pos[1]
    
                        const angle = Math.atan2(dy, dx)
    
                        bird.dirVels.push({
                            speed: 1,
                            angle: angle,
                            div: 1.05
                        })

                        if(isColliding(enemy.elem, bird) && e.gameUpdates - bird.lastHitDate > 10 && enemy.elem.data.active) {
                            const damage = enemy.elem.data.damage(player.stats.bullet.damage)
                            bird.lastHitDate = e.gameUpdates

                            const popup = createPopupText(DeBread.round(damage), [...bird.pos])
                            popup.style.color = '#fff3bc'
                            popup.style.fontSize = Math.min(Math.max(damage / 5, 15), 50) + 'px'
                            doge('area').append(popup)
                        }
                    }

                    if(bird.ticksActive >= 500 * player.stats.player.passiveAbilityMult) {
                        createExplosion([...bird.pos],100,player.stats.bullet.damage*5,25,true,)
                        bird.remove()
                    }

                    doge('area').querySelectorAll('.chudChip').forEach(otherBird => {
                        const angle = Math.atan2(otherBird.pos[1] - bird.pos[1], otherBird.pos[0] - bird.pos[0])
                        if (isColliding(bird, otherBird) && bird !== otherBird) {
                            const distance = Math.sqrt(
                                Math.pow(bird.pos[0] - otherBird.pos[0],2) + 
                                Math.pow(bird.pos[1] - otherBird.pos[1],2)
                            )
                            
                            const overlap = (36 - distance) / 10
                            bird.pos[0] -= Math.cos(angle) * overlap
                            bird.pos[1] -= Math.sin(angle) * overlap                    
                        }
                    })

                    bird.ticksActive++
                }

                doge('area').append(bird)
            }
        },
    }
]

const elixirs = [{
    strength: {
        name: 'Strength Elixir',
        desc: `
            <cg>+0.15</cg> Damage multiplier<br>
            <cg>+0.15</cg> Melee damage multiplier
        `,
        baseCost: 100,
        costIncrease: 1.25,
        buyLimit: Infinity,
        tier: 0,

        apply: () => {
            modifyStat(['bullet','damageMult'], '+=0.15')
            modifyStat(['melee','damageMult'], '+=0.15')
        }
    },
    fighter: {
        name: 'Fighter Elixir',
        desc: `
            <cg>+0.5</cg> Melee damage multiplier
        `,
        baseCost: 100,
        costIncrease: 1.15,
        buyLimit: Infinity,
        tier: 0,

        apply: () => {
            modifyStat(['melee','damageMult'], '+=0.5')
        }
    },
    gunslinger: {
        name: 'Gunslinger Elixir',
        desc: `
            <cg>+0.25</cg> Damage multiplier
        `,
        baseCost: 100,
        costIncrease: 1.5,
        buyLimit: Infinity,
        tier: 0,

        apply: () => {
            modifyStat(['bullet','damageMult'], '+=0.25')
        }
    },
    haste: {
        name: 'Haste Elixir',
        desc: `
            <cg>+0.5</cg> Speed<br>
            <cg>+5%</cg> Reload speed<br>
            <cg>-5%</cg> Shot cooldown<br>
            <cg>-5%</cg> Melee cooldown
        `,
        baseCost: 250,
        costIncrease: 1.2,
        buyLimit: Infinity,
        tier: 0,

        apply: () => {
            modifyStat(['player','speed'], '+=0.5')
            modifyStat(['ammo','reloadSpeed'], '*=0.95')
            modifyStat(['bullet','shotCooldown'], '*=0.95')
            modifyStat(['melee','cooldown'], '*=0.95')
        }
    },
    space: {
        name: 'Space Elixir',
        desc: `
            <cg>+10</cg> Area size
        `,
        baseCost: 100,
        costIncrease: 1.5,
        buyLimit: 15,
        tier: 0,

        apply: () => {
            modifyStat(['misc','areaSize'], '+=10')
            updateArea()
        }
    },
    consumer: {
        name: 'Consumer Elixir',
        desc: `
            <cg>+1</cg> Shop slots
        `,
        baseCost: 250,
        costIncrease: 5,
        buyLimit: 3,
        tier: 0,

        apply: () => {
            modifyStat(['shop','upgrades'], '+=1')
        }
    },
    power: {
        name: 'Power Elixir',
        desc: `
            <cg>+0.1</cg> POWER gain multiplier
        `,
        baseCost: 100,
        costIncrease: 2.5,
        buyLimit: 15,
        tier: 0,

        apply: () => {
            modifyStat(['player','powerGainMult'], '+=0.1')
        }
    },
    backstock: {
        name: 'Backstock Elixir',
        desc: `
            <cg>+1</cg> Shop rerolls
        `,
        baseCost: 100,
        costIncrease: 2,
        buyLimit: Infinity,
        tier: 0,

        apply: () => {
            modifyStat(['shop','rerolls'], '+=1')
        }
    },
    battery: {
        name: 'Battery Elixir',
        desc: `
            <cg>+10</cg> Max POWER
        `,
        baseCost: 125,
        costIncrease: 2,
        buyLimit: 10,
        tier: 0,

        apply: () => {
            modifyStat(['player','maxPower'], '+=10')
        }
    },
    clone: {
        name: 'Clone Elixir',
        desc: `
            Consumables gain a <cg>+10</cg>% chance to spawn a copy of itself when used.
        `,
        baseCost: 150,
        costIncrease: 2,
        buyLimit: 7,
        tier: 0,

        apply: () => {
            modifyStat(['player','consumableCloneChance'],'+=10')
        }
    },
    greed: {
        name: 'Greed Elixir',
        desc: `
            Waves drop <cg>+10%</cg> more money.<br>
            Enemies gain a <cg>+20%</cg> chance to drop a random coin on death.
        `,
        baseCost: 500,
        costIncrease: 3,
        buyLimit: 5,
        tier: 0,

        apply: () => {
            modifyStat(['misc','waveMoneyMult'],'+=0.1')
            modifyStat(['enemy','coinChance'],'+=20')
        }
    }
}]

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
        Brick: {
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
        KingOfHearts: {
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
        Astrophage: {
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
                renderStats()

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
        Heroin: {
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

// console.log(pingas)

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

function getRandomItem(luckMod) {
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