function createPlayer() {
    return {
        alive: true,
        active: true,
        fightingBoss: false,

        //Position stuff
        pos: [doge('area').offsetWidth / 2 - doge('player').offsetWidth / 2,doge('area').offsetHeight / 2 - doge('player').offsetHeight / 2],
        centerPos: [0,0],
        rectPos: [0,0],
        vel: [0,0],

        dirVels: [],

        lastDustParticle: 0,
        restartProgress: 0,
        
        wave: 0,
        lastWaveDate: 0,
        autoWavesPaused: false,
        perfectWave: true,
        waveStartDelay: 25,
        lastKillDate: 0,
        timesHit: 0,
        bossInterval: 25,

        texturePos: [0,0],

        isCharging: false,
        chargeStartDate: 0,
        chargeDmgMult: 1,

        inPortal: false,
        shopsSkipped: 0,
        itemsBoughtInCurrentShop: 0,
        
        immune: 0,

        health: 100,
        hardDamage: 0,
        power: 0,
        rerolls: 0,

        ccm: 0,
        lastCcmIncrease: 0,

        onFire: false,

        score: 0,
        combo: 0,
        scoreMult: 1,

        money: 25,
        keys: 0,
        perfectSet: true,

        hideUI: false,
        allowWaveProgression: true,
        allowShop: true,
        allowBosses: true,
        allowMinibosses: true,

        weapon: 'gun',
        characterWeapon: weaponPresets.gun,

        lastHitDate: 0,
        lastHardDamageHitDate: 0,

        powerItem: undefined,
        secondaryPowerItem: powerItems[5].empty,
        consumable: undefined,
        lastUsedConsumable: undefined,

        statusEffects: [],

        lastMeleeDate: 0,
        lastGrazeDate: 0,

        canUsePowerItem: true,
        canUseConsumable: true,

        bossAreaSize: 0,

        tutorial: {
            stage: -1,

            goal: 0,
            goalValue: 0,
        },

        bulletsShot: 0,
        bulletsHit: 0,

        gameOverStats: {
            enemiesKilled: 0,
            damageTaken: 0,
            damageGiven: 0,
            moneySpent: 0,
            rerolls: 0,
            items: 0,
        },

        shopWeights: [
            90, //Item
            6, //Power item
            5, //Elixir
            15, //Consumables
        ],

        shopWeightMults: [
            1,
            1,
            1,
            1,
            1
        ],

        elixirIDs: [],
        elixirs: [],

        itemsBought: [],

        moneyBonusQueue: [],
        
        visibleStats: [
            'player-speed',
            'bullet-damage',
            'bullet-critChance',
            'bullet-speed',
            'bullet-range',
            'bullet-shotCooldown',
            'ammo-reloadSpeed',
            'melee-damage',
            'melee-cooldown',
            'shop-luck',
            'shop-rerollPrice',
        ],
        

        stats: {
            player: {
                immune: false,
                immunityTime: 5, //How long (in ticks) the player becomes immune after being hit.
                speed: 5, //The max speed the player can move.
                speedStep: 2.5, //The amount the player velocity changes every tick to reach the target speed value.
                speedMax: 10,
                size: 36, //Player size. (in pixels)

                maxHealth: 100, //Max player health.
                healthRegen: 0,
                healthDecay: 0,
                armor: 1,
                cannotHeal: 0,
                obscuredHealth: 0,

                socksDamage: 0,
                thirdEye: 0,
                passiveAbilityMult: 1,

                powerGainMult: 1,
                maxPower: 100,
                powerRegen: 0,
                powerItemRepeatChance: 0,
                powerItemRepeats: 0,
                
                grazeSize: 2, //How big (in player sizes) the graze hitbox is.
                grazeCooldown: 5, //How long (in ticks) between each graze tick.

                parryHeal: 5, //How much the player heals after performing a parry.
                parryPoisonDmg: 0, //How much damage (as a percent of the player damage) a poison field (from a parried bullet) deals every poison field tick.
                parryPoisonTicks: 0, //How many times a poison field (from a parried bullet) attempts to damage an enemy before destroying.
                parryPoisonSize: 0, //How big (in pixels) the parried poison fields are.
                parryShrapnel: 0,
                parryHoming: 0,

                waveHeal: 0,

                contactDamage: 0, //How much damage the player deals to colliding enemies every tick.

                explosiveHitChance: 0, //The chance of creating an explosion when the player is hit. (1 = 1% chance)
                explosiveHitDamage: 0, //How much damage the explosion created from getting hit by an enemy deals. (as a percent of player damage) (1 = 100% of player damage)

                explosiveHeal: 0, //How much HP the player heals when getting hit by an explosion.

                weaponContactDamage: 0, //How much damage every tick the players weapon deals to enemies that are colliding with it.
                weaponContactDamageColor: [[255,255],[0,255],[0,0]],
                maxWeaponDistance: 50,
                
                fireTouch: false,
                fireDamageMult: 1,

                interestCap: 25,
                couponBonus: 0,

                droolSize: 0,

                canCarrySecondaryPowerItem: false,

                maryContactDamage: 0,

                leech: 0,

                static: 0,

                consumableCloneChance: 0,

                enableWisps: false,

                shadow: 0,
                crosshairJitter: 0,
                enemyProjSpeedMult: 1,
                playerProjSpeedMult: 1,
            },

            shop: {
                upgrades: 3, //How many upgrades appear in the shop.
                elixirs: 3, //How many elixirs appear in the shop.
                luck: 0, //Increases the chance of higher quality items appearing in the shop.
                rerolls: 0, //How many times the player can reroll the shop.
                rerollPrice: 25,
                priceMult: 1,

                pepsifyChance: 0,
            },

            bullet: {
                damage: 5, //How much damage a bullet deals when colliding with an enemy. This also influences other player attacks.
                damageMult: 1, //Multiplies damage stat.
                speed: 10, //How much (in pixels) the bullet travels every tick.
                size: 8, //How large (in pixels) bullets are.
                shotCooldown: 3, //The minimum amount of time (in ticks) between being availble to fire a projectile. 
                lastShotDate: 0, //Ignore this
                lastShotID: 0, //Ignore this too
                range: 100, //The amount of ticks a bullet is alive before being destroyed.
                speedDiv: 1,

                critChance: 0, //The percent chance of a bullet dealing critical damage. (1 = 1% chance)
                critDamageMult: 1.25, //The amount that the bullet damage is multiplied by when it is considered a crit.
                
                split: 0, //The amount of projectiles projectiles split into.
                splits: 0, //The amount of times that a bullet can split.
                
                bounces: 0, //The amount of times a bullet can bounce off of a wall before destroying.
                
                drillChance: 0,
                drillTicks: 0, //The amount of times a bullet can hit an enemy before being destroyed.
                damageInterval: 0,
                
                explosionSize: 0, //The size (in pixels) of the explosion a bullet creates when being destroyed.
                fireyAmmoChance: 0,
                fireyAmmo: false,

                heal: 0, //The amount of HP a bullet heals the player when hitting an enemy.
                
                electricChainLength: 0, //The amount of enemies electicity can chain between.
                electricChainReach: 0, //The distance that electricity can reach.
                
                knockback: 1, //The amount (in pixels) an enemy gets knocked back when getting hit by a bullet.
                
                multishot: 1, //The amount of bullets shot at once when pressing left click.
                
                sharpChance: 0,

                poisonFieldChance: 0, //The chance of a bullet creating a poison field when destroyed. (1 = 1% chance)
                poisonFieldSize: 0, //The size of the poison field created by a bullet.
                poisonFieldDmgPercent: 0, //The percent of player damage the poison field deals to enemies.
                poisonFieldTicks: 0, //How many times the poison field (from bullet) attempts to damage an enemy before destroying.
                poisonFieldColor: [255,0,0], //The color of the poison field created by a bullet.

                recoil: 0, //The amount (in pixels) that the player gets knocked back when firing their weapon.
                physRecoil: 5,
                accuracy: 10, //How much the bullet target can deviate from the crosshair. (Higher = lower accuracy)

                magnetStrength: 0, //How much bullets gravitate towards the nearest enemy. (Higher = stronger) (Magnetic ammo increases by 0.2)

                randDmgMult: 1, //How much a bullets damage is multiplied by between 1 and this value.

                grow: 0, //How much a bullets size and damage is multiplied by every tick. (This value is added by 1, 0.25 grow = 1.25x)
                hitDamageMult: 1,

                thornDamage: 0, //How much damage the player takes when firing a bullet.

                spin: 0, //How many degrees bullets rotate every tick.

                slow: 0,

                coinChance: 0, //The percent chance of the bullet spawning a coin when hitting en enemy
                candyChance: 0,

                radiationSize: 0,

                loops: 0,

                enemyBurst: 0,

                style: 0, //0: Player bullet, 1: Enemy projectile
                shotParticles: true,
                shotParticleColor: [255,255,255],
                lockRot: false,
                silentShot: false,

                parryParticleColor: [[255,255],[0,255],[0,0]]
            },
            melee: {
                damage: 25, //How much damage is dealt to enemies within the players melee hitbox.
                damageMult: 1, //Multiplies damage stat.
                cooldown: 75, //How long (in ticks) it takes to recharge the cooldown.
                size: 25, //How large (in pixels) the melee hitbox is.
                knockback: 5,

                explosionPower: 0, //How big and powerful the explosion created by meleeing an enemy is.
                heal: 0, //How much the player heals when meleeing an enemy.
                applyBleeding: false,
            },
            ammo: {
                current: 10, //Ignore this
                max: 10, //The max ammount of ammo the player can hold.
                
                reloadSpeed: 60, //How long (in ticks) it takes to reload the weapon.
                reloadDate: 0, //Ignore this
                isReloading: false, //Ignore this

                autoFire: false, //Determines whether or not bullet automatically fire when holding left-click.
                stationaryFire: false, //Determines if the player has to be stationary to fire projectiles.

                garandReload: false, //Determines if the player can only reload when at 0 ammo.

                chargeShot: false, //Determines if the player can hold left click to fire stronger projectiles.
                chargeTime: 0, //How long (in ticks) it takes to deal maximum damage with a charge shot.
                chargeMultCap: 0, //The max amount the bullet damage is multiplied by when firing a max charge shot.

                stillSpeedIncrease: 0,

                burst: 1,
                burstInterval: 4,

                slipReload: false,

                areaShake: 0,
                sfx: 'audio/shoot.mp3',
                reloadSfx: 'audio/reload-full.mp3'
            },
            enemy: {
                levelIncrease: 0, //How many levels enemies are offset by.
                speedMult: 1, //How much enemy speed is multiplied by. This also effects shot and melee cooldowns.
                moneyMult: 1, //How much the amount of money an enemy drops is multiplied by.
                coinChance: 0,
                itemChance: 0, //The chance that an item drops from enemies after they are killed.
                candyChance: 0, //The chance that a candy drops from enemies after they are killed.
            },
            misc: {
                areaSize: 500,
                areaDistortion: 0,
                waveInterval: 1000, //How long (in ticks) between each wave spawning.
                waveMoneyMult: 1,
                horseWeapon: false,
                horseIncrease: 1,
                pepsiPower: 1,
            },
            cheats: {
                invincible: false,
            }
        },
        
        elem: doge('player'),

        //Functions
        damage: (baseAmount, light, origin, hardDamage = 0, ignoreImmunity, dontUpdateHitDate) => {
            if(player.alive && baseAmount) {
                let amount = baseAmount

                if(player.stats.player.immune && baseAmount > 0) {
                    amount = 0
                }

                if(player.inPortal && baseAmount > 0 && player.health <= 1) {
                    return
                }

                if(amount > 0 && ((!player.immune && e.gameUpdates - player.lastHitDate >= player.stats.player.immunityTime && !player.stats.cheats.invincible) || ignoreImmunity)) { //Damage
                    amount /= (player.stats.player.armor ?? 0)


                    if(player.health - amount < 1 && player.health > 1) { //Grace
                        player.health = 1
                    } else {
                        player.health -= amount
                    }
                    
                    player.hardDamage += hardDamage
                    player.hardDamage = Math.max(Math.min(player.hardDamage, player.stats.player.maxHealth * 0.75),0)
                    if(hardDamage) {
                        player.lastHardDamageHitDate = e.gameUpdates
                    }
                    if(!dontUpdateHitDate) {
                        player.lastHitDate = e.gameUpdates
                    }
                    
                    if(!light) {
                        player.perfectSet = false
                        
                        player.combo = Math.round(player.combo / 2)
                        player.getPower(-(Math.min(amount / 2, 15)))
                        
                        doge('streakCount').innerText = 'x'+Math.floor(player.combo/100)
                        DeBread.easeShake(doge('streakCount'),10,5,0.25)
                        
                        if(player.health <= 0) {player.kill()}

                        //Passive stuff
                        //Explosive Damage
                        if(DeBread.randomNum(1,100) < player.stats.player.explosiveHitChance) {
                            createExplosion([...player.centerPos],player.stats.player.size * 3, player.stats.bullet.damage * player.stats.player.explosiveHitDamage, 50, true)
                        }

                        //Challenge stuff
                        if(saveData.selectedChallenges.includes('perfect') && doge('perfect') && player.timesHit === 0) {
                            DeBread.playSound('audio/perfectFail.mp3')
                            DeBread.easeShake(doge('perfect'),10,10,0.25)
                            player.allowShop = false
                        }
                        player.timesHit++
    
                        //Hit effects
                        DeBread.playSound('audio/hit.mp3')
                        DeBread.easeShake(doge('healthBarContainer'), 10, Math.min(amount / 6, 25), 0.5)

                        DeBread.easeShake(doge('area'), 10, Math.min(amount / 10, 10), 0.5)

                        player.elem.style.animation = 'none'
                        setTimeout(() => {
                            player.elem.style.animation = 'playerHit 250ms ease-out 1 forwards'
                        }, e.gameUpdateInterval)

                        for(func of player.events.onDamage) {
                            func()
                        }
                    }
                } else if(amount < 0) { //Heal
                    let idolAlive = false
                    for(const enemy of elems.enemies) {
                        if(enemy.data.data.name === 'Idol' && enemy.data.active) {
                            idolAlive = true
                            break
                        }
                    }

                    if(player.health < player.stats.player.maxHealth && !light) {
                        const popup = createPopupText('+'+DeBread.round(Math.abs(amount), 1), player.centerPos)
                        popup.style.color = 'rgb(100,255,100)'
                        popup.style.fontSize = '10px'
                        doge('area').append(popup)
    
                        for(let i = 0; i < 10; i++) {
                            createParticle(
                                1,
                                [...player.centerPos],
                                DeBread.randomNum(3,12,10),
                                1.3,
                                DeBread.randomNum(0,Math.PI*2,10),
                                5,
                                1.15,
                                25,
                                {color: `rgb(100,255,100)`}
                            )
                        }

                        for(statusEffect of player.statusEffects) {
                            if(statusEffect.class === 'bleeding') {
                                statusEffect.duration = 0
                                break
                            }
                        }
                    }

                    if(!idolAlive) {
                        player.health -= amount
                    }

                    for(func of player.events.onHeal) {
                        func()
                    }
                }
                
                player.health = Math.max(0,Math.min(player.health,player.stats.player.maxHealth - player.hardDamage))
                
                if(!player.stats.player.obscuredHealth) {
                    doge('healthBar').style.width = player.health / player.stats.player.maxHealth * 100 + '%'
                    doge('hardDamageBar').style.width = player.hardDamage / player.stats.player.maxHealth * 100 + '%'
                }
                doge('healthBarNum').innerHTML = ''
                const healthNum = document.createElement('div')
                for(let i = 0; i < (player.stats.player.obscuredHealth ? 3 : formatNumber(Math.ceil(player.health)).length); i++) {
                    const num = healthNum.cloneNode()
                    num.innerText = player.stats.player.obscuredHealth ? '?' : formatNumber(Math.ceil(player.health))[i]
                    doge('healthBarNum').append(num)
                    
                    DeBread.easeShake(num, 10, Math.min(amount / 3, 25), 0.5)
                } 

                //Health based effects
                if(player.health <= player.stats.player.maxHealth * 0.25) {
                    doge('healthBarContainer').style.animation = 'healthBarAnim 1s ease-out infinite forwards'
                } else {
                    doge('healthBarContainer').style.animation = 'none'
                }

                updateArea()

                return amount
            }
        },

        kill: () => {
            if(player.alive && saveData.gameSettings.gamemode < 2) {
                for(func of player.events.onDeath) {
                    func()
                }

                player.elem.style.opacity = '0'
                doge('weapon').style.opacity = '0'
                
                if(!characters[saveData.selectedCharacter].noDeathParticles) {
                    for(let i = 0; i < 10; i++) {
                        createParticle(
                            0,
                            [...player.centerPos],
                            DeBread.randomNum(0,10),
                            1.1,
                            DeBread.randomNum(0,Math.PI*2,10),
                            player.stats.player.size / 2,
                            1.1,
                            50,
                            {
                                color: `rgb(${characters[saveData.selectedCharacter].color})`
                            }
                        )
                    }
                }

                modifyStat(['player','size'],'=0')
                DeBread.easeShake(doge('area'), 25, 2, 0.05)

                if(saveData.selectedCharacter === 'debread') {
                    getAchievement('Rebrand')
                }
        
                setTimeout(() => {
                    doge('innerGameOverStuffContainer').innerHTML = ''
                    for(item of player.itemsBought) {
                        let alreadyBought = false
                        doge('innerGameOverStuffContainer').querySelectorAll('div').forEach(img => {
                            if(img.id === item.id) {
                                img.querySelector('span').innerText++
                                alreadyBought = true
                            }
                        })
                        if(!alreadyBought) {
                            const img = document.createElement('div')
                            img.innerHTML = '<span>1</span>'
                            img.id = item.id
                            addStyles(img, {
                                backgroundImage: `url(graphics/upgrades/${item.id}.png)`,
                                backgroundSize: '32px 32px',
                                width: '32px',
                                height: '32px',
                                position: 'relative'
                            })

                            addStyles(img.querySelector('span'), {
                                fontWeight: '700',
                                filter: 'drop-shadow(0px 0px 5px black)',
                                textShadow: '-1px -1px 0px black, 0px -1px 0px black, 1px -1px 0px black, -1px 0px 0px black, 1px 0px 0px black, -1px 1px 0px black, 0px 1px 0px black, 1px 1px 0px black'
                            })

                            doge('innerGameOverStuffContainer').append(img)
                        }
                    }

                    doge('go-score').innerText = DeBread.round(player.score).toString().padStart(10,0)
                    doge('go-wave').innerText = player.wave
                    doge('go-character').src = `graphics/characters/${saveData.selectedCharacter}Portrait.png`

                    doge('go-moneySpent').innerText = `$${DeBread.round(player.gameOverStats.moneySpent)}`
                    doge('go-damageDelt').innerText = formatNumber(player.gameOverStats.damageGiven)
                    doge('go-enemiesKilled').innerText = formatNumber(player.gameOverStats.enemiesKilled)

                    doge('gameOverContainer').style.display = 'flex'

                    doge('go-mods').innerHTML = ''
                    for(const challenge of saveData.selectedChallenges) {
                        const icon = document.createElement('img')
                        icon.width = 32
                        icon.src = `graphics/challenges/${challenge}.png`
                        doge('go-mods').append(icon)
                    }
                }, 2500);

                player.alive = false
                saveData.stats.list.Times_Died++
            }
        },

        melee: () => {
            if(e.gameUpdates - player.lastMeleeDate >= player.stats.melee.cooldown) {
                doge('meleeHitbox').style.animation = 'meleeHitboxHit 500ms ease-out 1 forwards'
                elems.enemies.forEach(enemy => {
                    if(isColliding(doge('meleeHitbox'), enemy) && enemy.data.active) {
                        const popup = createPopupText(DeBread.round(enemy.data.damage(player.stats.melee.damage * player.stats.melee.damageMult)), [...enemy.data.centerPos])
                        popup.style.color = 'white'
                        popup.style.fontSize = Math.min(Math.max(player.stats.melee.damage / 5, 15), 50) + 'px'
                        doge('area').append(popup)

                        if(player.stats.melee.applyBleeding) {
                            enemy.data.isBleeding = true
                        }

                        if(!enemy.data.alive) {
                            getAchievement('Knuckle_Sandwich')
                        }

                        if(enemy.data.alive) {
                            enemy.onMeleed?.()
                        }

                        player.damage(-player.stats.melee.heal)

                        getStyle(styles.punch)

                        if(player.stats.melee.explosionPower) {
                            createExplosion([...doge('meleeHitbox').pos], 50 + player.stats.melee.explosionPower, player.stats.melee.damage, 10, true)
                        }

                        if(player.stats.melee.knockback > 0) {
                            enemy.data.dirVels.push({
                                angle: Math.atan2(enemy.data.centerPos[1] - player.centerPos[1], enemy.data.centerPos[0] - player.centerPos[0]),
                                speed: player.stats.melee.knockback,
                                div: 1.25,
                            })
                        }
                    }
                })

                //Parry
                let projectileHit = false
                doge('area').querySelectorAll('.projectile').forEach(projectile => {
                    if(isColliding(doge('meleeHitbox'), projectile) && !projectile.cannotBeParried) {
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

                        for(func of player.events.onParry) {
                            func(projectile)
                        }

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

                        if(player.tutorial.stage === 7) {
                            player.tutorial.goalValue++
                            updateTutorialGoal()
                        }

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
                doge('area').querySelectorAll('.superMagnet').forEach(magnet => {
                    if(isColliding(doge('meleeHitbox'), magnet)) {
                        magnet.destroy()
                    }
                })
                if(projectileHit) {
                    DeBread.pauseInterval(1)
                    DeBread.shake(doge('area'), 10, 5, 5, 250)
                    setTimeout(() => {
                        DeBread.pauseInterval(1)
                    }, 250);
                }

                player.lastMeleeDate = e.gameUpdates
            }
        },

        getPower: (amount, ignoreAnimation) => {
            const prevAmount = player.power
            let multiplier = 1
            if(amount > 0 && !isNaN(player.stats.player.powerGainMult)) multiplier = player.stats.player.powerGainMult
            player.power = Math.max(Math.min(player.power + amount * multiplier, player.stats.player.maxPower), 0)

            updateUI()

            if(player.powerItem) {
                doge('powerItem').style.filter = player.power >= player.powerItem.charge ? 'grayscale(0)' : 'grayscale(1)'
    
                if(!ignoreAnimation) {
                    if(prevAmount >= player.powerItem.charge && player.power < player.powerItem.charge) {
                        DeBread.shake(doge('powerItem'), 10, 5, 5, 100)
                        doge('powerItem').style.animation = 'none'
                    }
        
                    if(prevAmount < player.powerItem.charge && player.power >= player.powerItem.charge) {
                        doge('powerItem').style.animation = 'powerItemPulse 500ms ease-out 1 forwards'
                    }
                } else {
                    doge('powerItem').style.animation = 'none'
                }
            }

            if(player.power === player.stats.player.maxPower) {
                doge('powerContainer').style.animation = 'powerBarAnim 1s ease-out infinite forwards'
            } else {
                doge('powerContainer').style.animation = 'none'
            }

            if(player.power === 100 && saveData.gameSettings.gamemode === 1) {
                player.power = 0
                updateUI()

                let itemPicked = false
                while(!itemPicked) {
                    const randomKey = Object.keys(upgrades[4])[DeBread.randomNum(0,Object.keys(upgrades[4]).length-1)]
                    const randomItem = upgrades[4][randomKey]

                    let meetsRequirement = true
                    if(randomItem.requirement) {
                        meetsRequirement = randomItem.requirement()
                    }

                    if(randomItem.unlockable) {
                        meetsRequirement = saveData.stats.unlocked.items.includes(randomKey)
                    }

                    if(meetsRequirement) {
                        itemPicked = true
                        createFloorItem([...player.centerPos], randomKey, randomItem)
                    }
                }
            }
        },

        usePowerItem: () => {
            if(player.powerItem && player.canUsePowerItem) {
                let requirementPassed = player.powerItem?.useRequirement?.() ?? true
                
                if(player.power >= player.powerItem.charge && requirementPassed || saveData.gameSettings.gamemode === 2) {
                    let repeats = player.stats.player.powerItemRepeats+1
                    repeats += Math.floor(player.stats.player.powerItemRepeatChance / 100)

                    if(DeBread.randomNum(1,100) < player.stats.player.powerItemRepeatChance % 100) {
                        repeats++
                    }

                    if(player.powerItem.ignoreRepeats) {
                        repeats = 1
                    }

                    for(let i = 0; i < repeats; i++) {
                        createTimeout(() => {
                            player.powerItem.use(player.powerItem)
                        }, (10 / repeats) * i)
                    }
                    player.getPower(-player.powerItem.charge, true)

                    doge('powerItem').style.animation = ''
                    requestAnimationFrame(() => {
                        doge('powerItem').style.animation = 'powerItemPulse 500ms ease-out 1 forwards'
                    })

                    if(player.tutorial.stage === 27) {
                        player.tutorial.goalValue++
                        updateTutorialGoal()
                    }

                    for(func of player.events.onPowerItemUse) {
                        func(player.powerItem)
                    }
                }

                if(player.power < player.powerItem.charge && saveData.gameSettings.gamemode !== 2) {
                    DeBread.shake(doge('powerContainer'),10,10,0,250)
                }
            }
        },

        getCcm: (amount) => {
            player.ccm = Math.max(Math.min(player.ccm + amount,100),0)
            updateUI()

            if(amount > 0) {
                player.lastCcmIncrease = e.gameUpdates
            }

            if(player.ccm >= 100) {
                getAchievement('Cyberpsycho')
            }
        },

        useConsumable: () => {            
            if((player.consumable.useRequirement?.() ?? true) && player.canUseConsumable) {
                if(!player.consumable.ignoreLastUsed) {
                    player.lastUsedConsumable = player.consumable
                }
                player.consumable.use()
                for(let i = 0; i < Math.floor(player.stats.player.consumableCloneChance / 100); i++) {
                    createFloorConsumable([...player.centerPos],player.consumable)
                }
    
                if(DeBread.randomNum(1,100) < player.stats.player.consumableCloneChance % 100) {
                    createFloorConsumable([...player.centerPos],player.consumable)
                }
    
                for(func of player.events.onConsumableUse) {
                    func(player.consumable)
                }
    
                player.consumable = undefined
    
                if(player.tutorial.stage === 29) {
                    player.tutorial.goalValue++
                    updateTutorialGoal()
                }

                updateUI()
            }
        },

        getMoney: (amount) => {
            player.money += amount

            doge('gameMoneyCount').innerText = `${saveData.selectedCharacter === 'walf' ? '' : '$'}`+formatNumber(Math.floor(player.money))+`${saveData.selectedCharacter === 'walf' ? '🧇' : ''}`
            doge('gameMoneyCount').style.setProperty('--moneyRot',DeBread.randomNum(-5,5)+'deg')
            doge('gameMoneyCount').style.setProperty('--moneyScale', 1 + Math.max(Math.min(amount / 50, 1), -0.1))
            doge('gameMoneyCount').style.animation = ''
            requestAnimationFrame(() => {
                doge('gameMoneyCount').style.animation = 'moneyPulse 500ms ease-out 1 forwards'
            })

            if(player.money >= 1000) {
                getAchievement('Greed')
            }
        },

        updatePosition: () => {
            if(player.alive) {
                const elem = player.elem
        
                //Lock in-bounds
                if(player.pos[0] < 0) {
                    player.pos[0] = 0
                    player.vel[0] = 0
                }

                if(player.pos[1] < 0) {
                    player.pos[1] = 0
                    player.vel[1] = 1
                }

                if(player.pos[0] > doge('area').offsetWidth - player.elem.offsetWidth) {
                    player.pos[0] = doge('area').offsetWidth - player.elem.offsetWidth
                    player.vel[0] = 0
                }
                if(player.pos[1] > doge('area').offsetHeight - player.elem.offsetHeight) {
                    player.pos[1] = doge('area').offsetHeight - player.elem.offsetHeight
                    player.vel[1] = 0
                }

                //dirVels
                for(let i = 0; i < player.dirVels.length; i++) {
                    const dirVel = player.dirVels[i]
                    player.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                    player.pos[1] += Math.sin(dirVel.angle) * dirVel.speed

                    dirVel.speed /= dirVel.div
                    if(Math.abs(dirVel.speed) <= 0.1) {
                        player.dirVels.splice(i, 1)
                    }
                }

                addStyles(elem, {
                    left: DeBread.round(player.pos[0])+'px',
                    top: DeBread.round(player.pos[1])+'px',
                    width: player.stats.player.size+'px',
                    height: player.stats.player.size+'px',
                })

                doge('playerTexture').style.height = 74 * (player.stats.player.size / 36) + 'px'

                //Weapon position
        
                const angle = Math.atan2(e.cursorPos[1] - player.rectPos[1] - player.elem.offsetHeight / 2, e.cursorPos[0] - player.rectPos[0] - player.elem.offsetWidth / 2)
                const weapon = weapons[player.weapon]
                const cursorDisance = Math.sqrt(
                    Math.pow(player.rectPos[0] + player.elem.offsetWidth / 2 - e.cursorPos[0], 2)+
                    Math.pow(player.rectPos[1] + player.elem.offsetHeight / 2 - e.cursorPos[1], 2)
                ) + (weapon.textureSize[0] + weapon.textureSize[1])/2
                        
                doge('weapon').pos = [
                    Math.max(Math.min(player.centerPos[0] + Math.cos(angle) * Math.min(cursorDisance / 2, player.stats.player.maxWeaponDistance), doge('area').offsetWidth), 0),
                    Math.max(Math.min(player.centerPos[1] + Math.sin(angle) * Math.min(cursorDisance / 2, player.stats.player.maxWeaponDistance), doge('area').offsetHeight), 0)
                ]

                for(let i = 0; i < weaponDirVels.length; i++) {
                    const dirVel = weaponDirVels[i]
                    doge('weapon').pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                    doge('weapon').pos[1] += Math.sin(dirVel.angle) * dirVel.speed
        
                    dirVel.speed /= dirVel.div
                    if(Math.abs(dirVel.speed) <= 0.1) {
                        weaponDirVels.splice(i, 1)
                    }
                }

                addStyles(doge('weapon'), {
                    left: doge('weapon').pos[0]+'px',
                    top: doge('weapon').pos[1]+'px'
                })

                doge('meleeHitbox').pos = [...doge('weapon').pos]
                doge('meleeHitbox').style.left = doge('meleeHitbox').pos[0]+'px'
                doge('meleeHitbox').style.top = doge('meleeHitbox').pos[1]+'px'

                if(player.pos[0] + player.elem.offsetWidth / 2 > doge('weapon').pos[0]) {
                    doge('weapon').style.transform = 'scale(1, -1)'
                    doge('weapon').style.rotate = angle + 'rad'
                } else {
                    doge('weapon').style.transform = 'scale(1, 1)'
                    doge('weapon').style.rotate = angle + 'rad'
                }

                if(player.stats.player.weaponContactDamage && e.gameUpdates % 5 === 0) {
                    createParticle(
                        1,
                        [
                            doge('weapon').getBoundingClientRect().left + doge('weapon').offsetWidth / 2 - doge('area').getBoundingClientRect().left,
                            doge('weapon').getBoundingClientRect().top + doge('weapon').offsetHeight / 2 - doge('area').getBoundingClientRect().top
                        ],
                        DeBread.randomNum(3,7,10),
                        1.25,
                        DeBread.randomNum(0,Math.PI*2,10),
                        5,
                        1.1,
                        25,
                        {color: `rgb(${DeBread.randomNum(player.stats.player.weaponContactDamageColor[0][0], player.stats.player.weaponContactDamageColor[0][1])}, ${DeBread.randomNum(player.stats.player.weaponContactDamageColor[1][0], player.stats.player.weaponContactDamageColor[1][1])}, ${DeBread.randomNum(player.stats.player.weaponContactDamageColor[2][0], player.stats.player.weaponContactDamageColor[2][1])}, 0.25)`}
                    )
                }

                //Melee hitbox
                addStyles(doge('meleeHitbox'), {
                    width: player.stats.melee.size+'px',
                    height: player.stats.melee.size+'px'
                })

                //Graze Hitbox
                addStyles(doge('grazeHitbox'), {
                    left: player.centerPos[0]+'px',
                    top: player.centerPos[1]+'px',
                    width: player.stats.player.size * player.stats.player.grazeSize + 'px',
                    height: player.stats.player.size * player.stats.player.grazeSize + 'px'
                })

                if(player.stats.player.contactDamage || player.stats.player.fireTouch) {
                    elems.enemies.forEach(enemy => {
                        if(isColliding(player.elem, enemy)) {
                            enemy.data.damage(player.stats.player.contactDamage, true)
                            if(!enemy.data.alive) {
                                getStyle(styles.trampled)
                            }

                            if(player.stats.player.fireTouch) {
                                enemy.data.onFire = true
                            }
                        }
                    })
                }
            }
        },

        applyStatusEffect: (id, duration, mode = 'set') => {
            let playerHas = false
            for(statusEffect of player.statusEffects) {
                if(statusEffect.class === id) {
                    playerHas = statusEffect
                    break
                }
            }

            if(playerHas) {
                if(mode === 'set') {
                    playerHas.duration = duration
                } else if(mode === 'add') {
                    playerHas.duration += duration
                }
            } else {
                const data = statusEffects[id].apply()
                player.statusEffects.push({
                    duration: duration,
                    end: () => {statusEffects[id].remove(data)},
                    class: id,
                })
            }
        },

        statUp: () => {
            const randomStats = [
                ['player','speed','+=0.1'],
                ['player','maxHealth','+=10'],
                ['player','maxPower','+=1'],
                ['player','grazeSize','+=0.1'],
                ['shop','luck','+=0.5'],
                ['bullet','damage','+=1'],
                ['bullet','shotCooldown','*=0.95'],
                ['bullet','range','+=5'],
                ['bullet','critChance','+=5'],
                ['bullet','critDamageMult','+=0.1'],
                ['melee','damage','+=2'],
                ['melee','cooldown','*=0.95'],
                ['melee','heal','+=1'],
                ['ammo','max','+=1'],
                ['ammo','reloadSpeed','*=0.95'],
            ]

            const randomStat = randomStats[DeBread.randomNum(0,randomStats.length-1)]
            modifyStat([randomStat[0],randomStat[1]], randomStat[2])
        },

        //Events
        leftClickEvents: [],
        shootRequirement: () => {return true},

        events: {
            onShoot: [],
            onWaveIncrease: [],
            onDamage: [],
            onHeal: [],
            onDeath: [],
            onReloadFinish: [],
            onEnemyDeath: [],
            onParry: [],
            onPickupCollected: [],
            onConsumableUse: [],
            onPowerItemUse: [],
        }
    }
}
let player = createPlayer()

const statusEffects = {
    strength: {
        name: 'Strength',
        desc: '<cg>+1</cg> projectile damage multiplier',

        apply: () => {
            modifyStat(['bullet','damageMult'],'+=1')
        },

        remove: () => {
            modifyStat(['bullet','damageMult'],'-=1')
        }
    },
    buff: {
        name: 'Buff',
        desc: '<cg>+1</cg> melee damage multiplier',

        apply: () => {
            modifyStat(['melee','damageMult'],'+=1')
        },

        remove: () => {
            modifyStat(['melee','damageMult'],'-=1')
        }
    },
    bleeding: {
        name: 'Bleeding',
        desc: 'Lose health over time. Heal to stop the effect.',

        apply: () => {
            modifyStat(['player','healthDecay'],'+=0.1')
        },

        remove: () => {
            modifyStat(['player','healthDecay'],'-=0.1')
        }
    },
    headache: {
        name: 'Headache',
        desc: 'Take <cb>50%</cb> more damage.',

        apply: () => {
            modifyStat(['player','armor'],'*=0.5')
        },

        remove: () => {
            modifyStat(['player','armor'],'/=0.5')
        }
    },
    leech: {
        name: 'Leech',
        desc: 'Take constant damage and hard damage.',

        apply: () => {
            modifyStat(['player','leech'],'+=1')
        },

        remove: () => {
            modifyStat(['player','leech'],'-=1')
        }
    },
    idol: {
        name: 'Idol',
        desc: 'Prevents healing.',

        apply: () => {
            modifyStat(['player','cannotHeal'],'+=1')
        },

        remove: () => {
            modifyStat(['player','cannotHeal'],'-=1')
        }
    },
    staticallyCharged: {
        name: 'Statically Charged',
        desc: 'Deal electricity damage to nearby enemies.',

        apply: () => {
            modifyStat(['player','static'],'+=3')
        },
        remove: () => {
            modifyStat(['player','static'],'-=3')
        }
    },
    high: {
        name: 'High',
        desc: 'Enemies are <cg>50%</cg> slower.<br>Take <cb>10</cb> damage when status effect ends.',

        apply: () => {
            modifyStat(['enemy','speedMult'], '/=2')
        },
        remove: () => {
            modifyStat(['enemy','speedMult'], '*=2')
            player.damage(10,true,undefined,0,true)
        }
    },
    immunity: {
        name: 'Immunity',
        desc: 'All damage taken is negated.',

        apply: () => {
            modifyStat(['player','immune'], '=true')
        },
        remove: () => {
            modifyStat(['player','immune'], '=false')
        }
    },
    spiky: {
        name: 'Spiky',
        desc: '<cg>+10</cg> contact damage',

        apply: () => {
            modifyStat(['player','contactDamage'],'+=10')
        },
        remove: () => {
            modifyStat(['player','contactDamage'],'-=10')
        }
    },
    spicy: {
        name: 'Spicy',
        desc: '<cg>+5</cg> Contact damage<br><cg>+5</cg> Speed'
    },
    fire: {
        name: 'Fire',
        desc: 'Take constant damage.',

        apply: () => {
            player.onFire = true
        },
        remove: () => {
            player.onFire = false
        }
    },
    scary: {
        name: 'Scary',
        desc: 'Enemies run away from the player.',

        apply: () => {
            player.scary = true
        },
        remove: () => {
            player.scary = false
        }
    },
    tidepod: {
        name: 'Tide Pod',
        desc: 'Enemies are frozen. Then take <cb>50</cb> damage.',

        apply: () => {
            const difference = player.stats.enemy.speedMult
            player.stats.enemy.speedMult = 0

            return {dif: difference}
        },
        remove: (data) => {
            player.stats.enemy.speedMult += data.dif
            player.damage(50,true)
            DeBread.playSound('audio/hit.mp3')
        }
    },
    buttery: {
        name: 'Buttery',
        desc: `
            <cb>-50%</cb> Friction<br>
            Create a trail of poison fields, mimicing player projectile attributes.
        `,

        apply: () => {
            player.stats.player.speedStep *= 0.1
            player.stats.player.droolSize += 50
        },
        remove: () => {
            player.stats.player.speedStep /= 0.1
            player.stats.player.droolSize -= 50
        }
    },
    astrophage: {
        name: 'Astrophage',
        desc: `
            <cg>+10</cg> Weapon contact damage
        `,

        apply: () => {
            player.stats.player.weaponContactDamage += 10
        },
        remove: () => {
            player.stats.player.weaponContactDamage -= 10
        }
    },
    perc30: {
        name: 'Perc 30',
        desc: `
            <cg>+5</cg> Speed<br>
            <cg>-75%</cg> Melee cooldown<br>
            <cg>+100</cg> Melee damage<br>
            <cg>+50</cg> Melee size
        `,

        apply: () => {
            modifyStat(['player','speed'],'+=5')
            modifyStat(['player','speedMax'],'+=5')

            modifyStat(['melee','cooldown'],'*=0.25')
            modifyStat(['melee','damage'],'+=100')
            modifyStat(['melee','size'],'+=50')
        },
        remove: () => {
            modifyStat(['player','speed'],'-=5')
            modifyStat(['player','speedMax'],'-=5')

            modifyStat(['melee','cooldown'],'/=0.25')
            modifyStat(['melee','damage'],'-=100')
            modifyStat(['melee','size'],'-=50')
        }
    },
    heroin: {
        name: 'Herion',
        desc: `
            <cg>+5</cg> Speed<br>
            <cg>+5</cg> Projectile damage multipler<br>
            <cg>+50%</cg> Reload speed<br>
            <cg>-50%</cg> Shot cooldown<br>
            Then take <cb>100</cb> damage.
        `,

        apply: () => {
            modifyStat(['player','speed'],'+=5')
            modifyStat(['player','speedMax'],'+=5')
            modifyStat(['bullet','damageMult'],'+=5')
            modifyStat(['bullet','damage'],'+=0')

            modifyStat(['ammo','reloadSpeed'],'*=0.5')
            modifyStat(['bullet','shotCooldown'],'*=0.5')
        },
        remove: () => {
            modifyStat(['player','speed'],'-=5')
            modifyStat(['player','speedMax'],'-=5')
            modifyStat(['bullet','damageMult'],'-=5')
            modifyStat(['bullet','damage'],'+=0')

            modifyStat(['ammo','reloadSpeed'],'/=0.5')
            modifyStat(['bullet','shotCooldown'],'/=0.5')

            player.damage(100, true)
        }
    },
}