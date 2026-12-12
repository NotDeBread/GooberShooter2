const enemies = {
    guy: {
        name: 'Guy',
        desc: 'A small enemy that does little contact damage.',
        color: [255,100,100],
        size: 40,
        health: 25,
        speed: 2,
        meleeDamage: 5,

        credits: 1,
    },
    scout: {
        name: 'Scout',
        desc: 'A medium-sized enemy that does contact damage.',
        color: [255,82,148],
        size: 50,
        health: 50,
        speed: 3,
        meleeDamage: 10,

        credits: 2,
    },
    goon: {
        desc: 'A slow moving enemy that shoots medium-damage projectiles.',
        name: 'Goon',
        color: [255,243,82],
        size: 50,
        health: 75,
        speed: 1,
        meleeDamage: 3,

        projectile: {
            cooldown: 75,
            size: 10,
            damage: 20,
            speed: 5,
        },

        credits: 3,
    },
    machinist: {
        desc: 'A slow moving enemy that radpidly shoots low-damage projectiles.',
        name: 'Machinist',
        color: [255,82,238],
        size: 50,
        health: 75,
        speed: 1,
        meleeDamage: 3,

        projectile: {
            cooldown: 20,
            size: 7,
            damage: 5,
            speed: 5,
        },

        credits: 5,
    },
    brute: {
        name: 'Brute',
        color: [200,200,200],
        size: 60,
        health: 125,
        speed: 0.5,
        meleeDamage: 25,

        projectile: {
            cooldown: 100,
            size: 15,
            damage: 50,
            speed: 2,
        },

        credits: 8,
    },
    mutant: {
        name: 'Mutant',
        color: [125,255,125],
        size: 35,
        health: 60,
        speed: 0.000001,
        meleeDamage: 50,

        poisonDamage: 5,

        poisonField: {
            size: 100,
            damage: 10,
            rate: 25,
        },

        credits: 5,
    },
    pyro: {
        name: 'Pyro',
        color: [86,49,34],
        size: 50,
        health: 175,
        speed: 0.25,
        meleeDamage: 50,

        projectile: {
            cooldown: 100,
            size: 15,
            damage: 20,
            speed: 2,

            explosionSize: 100,
        },

        credits: 10,
    },
    monstrosity: {
        name: 'Monstrosity',
        color: [51,116,51],
        size: 50,
        health: 100,
        speed: 0.5,
        meleeDamage: 50,

        poisonDamage: 5,

        poisonField: {
            size: 125,
            damage: 25,
            rate: 10,
        },

        projectile: {
            cooldown: 75,
            size: 15,
            damage: 50,
            speed: 3,

            // poisonField: {
            //     size: 75,
            //     damage: 10,
            //     rate: 10,
            // }

            poisonFieldChance: 100,
            poisonFieldSize: 75,
            poisonFieldDmgPercent: 20,
            poisonFieldTicks: 10,
            poisonFieldColor: [51,116,51],
            poisonFieldTarget: [player.elem]
        },

        credits: 20,
    },
    bomber: {
        name: 'Bomber',
        desc: 'Very quick enemy that explodes on impact.',
        color: [255,0,0],
        size: 40,
        health: 10,
        speed: 5.5,
        credits: 10,
        regen: -0.1,

        explosive: {
            size: 100,
            damage: 50,
            impact: true,
        }
    },
    explosive: {
        name: 'Explosive',
        desc: 'Creates an explosion when damaged.',
        texture: 'explosive.png',
        color: [100,0,0],
        size: 40,
        health: 1,
        speed: 0,
        credits: 10,
        poor: true,

        explosive: {
            size: 150,
            damage: 75,
            impact: false,
        }
    },
    shrapnel_explosive: {
        name: 'Shrapnel Explosive',
        desc: 'Creates an explosion and a ring of particles when damaged.',
        texture: 'shrapnel_explosive.png',
        color: [150,50,50],
        size: 40,
        health: 1,
        speed: 0,
        credits: 20,
        poor: true,

        explosive: {
            size: 75,
            damage: 75,
            impact: false,
        },

        onDeath: enemy => {
            for(let i = 0; i < 6; i++) {
                createProjectile(
                    1,
                    [...enemy.data.centerPos],
                    (Math.PI*2 / 6) * i + DeBread.randomNum(-0.5,0.5,10),
                    {
                        size: 10,
                        speed: 7,
                        damage: 10,
                    },
                    [player.elem, ...elems.enemies]
                )
            }
        }
    },
    advanced_shrapnel_explosive: {
        name: 'Advanced Shrapnel Explosive',
        desc: 'Creates an explosion and a ring of homing particles when damaged.',
        texture: 'advanced_shrapnel_explosive.png',
        color: [184, 48, 255],
        size: 40,
        health: 1,
        speed: 0,
        credits: 50,
        poor: true,

        explosive: {
            size: 75,
            damage: 75,
            impact: false,
        },

        onDeath: enemy => {
            createTimeout(() => {
                for(let i = 0; i < 6; i++) {
                    createProjectile(
                        1,
                        [...enemy.data.centerPos],
                        (Math.PI*2 / 6) * i + DeBread.randomNum(-0.5,0.5,10),
                        {
                            size: 10,
                            speed: 7,
                            damage: 10,
                            magnetStrength: 0.5,
                            bounces: 1,
                            range: DeBread.randomNum(200,300),
                        },
                        [player.elem, ...elems.enemies]
                    )
                }
            },1)
        }
    },
    sprinter: {
        name: 'Sprinter',
        color: [54,78,111],
        size: 35,
        health: 30,
        speed: 6,
        credits: 10,
        meleeDamage: 5,
    },
    slime: {
        name: 'Slime',
        desc: 'A slow moving enemy that splits into smaller, less power versions of itself when killed.',
        color: [25,255,25],
        size: 50,
        heath: 35,
        speed: 2,
        health: 125,
        credits: 15,
        meleeDamage: 15,

        creep: {
            damage: 5,
            ticks: 20,
            tickRate: 10,
        },

        split: {
            times: 2,
            count: 2,
        }
    },
    cocoon: {
        name: 'Cocoon',
        desc: 'A stationary enemy that loses heath over time. Once killed, it spawns 5 spiders.',
        color: [194,192,172],
        size: 50,
        health: 200,
        speed: 0.0000001,
        credits: 20,
        regen: -0.5,

        split: {
            times: 1,
            count: 5,

            into: 'spider'
        }
    },
    spider: {
        name: 'Spider',
        desc: 'A small, quick-moving enemy that does little melee damage.',
        color: [64,68,72],
        size: 20,
        health: 20,
        speed: 5,
        credits: Infinity,
        hideLevel: true,

        coinOverride: 2,
        meleeDamage: 10,
    },
    leech: {
        name: 'Leech',
        desc: 'A small, immobile enemy that deals constant damage to the player while alive. Creates an implosion one killed.',
        color: [37,18,37],
        size: 25,
        health: 20,
        speed: 0,
        mounted: true,
        credits: 20,

        beamWidth: 15,

        tick: () => {
            player.applyStatusEffect('leech',2,'set')
        },

        onDeath: enemy => {
            createExplosion([...enemy.data.centerPos],100,0,-50,false,[[131,104],[43,29],[65,87]])
        }
    },
    idol: {
        name: 'Idol',
        desc: 'A small, immobile enemy that prevents the player from healing while alive. Creates an explosion once killed.',
        color: [183,244,255],
        size: 25,
        health: 20,
        speed: 0,
        mounted: true,
        credits: 20,

        beamWidth: 15,

        tick: () => {
            player.applyStatusEffect('idol',2,'set')
        },

        onDeath: enemy => {
            createExplosion([...enemy.data.centerPos],100,0,50,false,[[161,119],[255,205],[255,255]])
        }
    },
    replicator: {
        name: 'Replicator',
        desc: 'Slow-moving enemy that fires splitting projectiles.',
        color: [184, 110, 160],
        size: 50,
        health: 150,
        speed: 1,
        credits: 15,

        projectile: {
            cooldown: 120,
            size: 10,
            damage: 25,
            speed: 7,

            splits: 1,
            split: 3,
            bounces: 1,
            range: 25,
            speedDiv: 1.05,
        },
    },
    sorcerer: {
        name: 'Sorcerer',
        desc: 'Slow-moving enemy that fires seeking projectiles.',
        color: [144, 102, 179],
        size: 50,
        health: 150,
        speed: 1,
        credits: 15,

        projectile: {
            cooldown: 120,
            size: 10,
            damage: 25,
            speed: 5,

            magnetStrength: 1,
            range: 200,
        },
    },
    titan: {
        name: 'Titan',
        desc: 'A large, slow-moving enemy that fires huge projectiles that spawn poison fields.',
        color: [88,38,98],
        size: 75,
        health: 750,
        speed: 0.5,
        credits: 25,

        projectile: {
            cooldown: 120,
            size: 25,
            damage: 75,
            speed: 2,

            poisonField: {
                size: 50,
                damage: 10,
                rate: 10,
            }
        },
    },
    pyromaniac: {
        name: 'Pyromaniac',
        desc: 'A large, slow-moving enemy that fires large, explosive, splitting projectiles.',
        color: [135, 78, 59],
        size: 75,
        health: 250,
        speed: 0.5,
        credits: 30,
        explosionImmunity: true,

        projectile: {
            cooldown: 120,
            size: 25,
            damage: 25,
            speed: 15,
            range: 50,
            explosionSize: 100,
            bounces: 1,

            splits: 1,
            split: 3,
            speedDiv: 1.1,
        },
    },
    turret: {
        name: 'Turret',
        desc: 'A small, stationary enemy that rapidly fires low damage projectiles.',
        color: [79, 87, 110],
        size: 40,
        health: 250,
        speed: 0,
        credits: 20,
        mounted: true,
        
        projectile: {
            cooldown: 10,
            size: 10,
            damage: 10,
            speed: 5,
        },

        onDeath: enemy => {
            createExplosion([...enemy.data.centerPos],100,50,50,false,[[161,119],[255,205],[255,255]])
        }
    },
    experiment: {
        name: 'Experiment',
        desc: 'A small, stationary enemy that bursts into many projectiles.',
        color: [130, 68, 91],
        size: 25,
        health: 100,
        speed: 0,
        credits: 25,
        regen: 0.1,
        mounted: true,

        onSpawn: enemy => {
            enemy.ticksActive = 0
        },

        tick: enemy => {
            enemy.ticksActive++
            
            addStyles(enemy, {
                width: `${25 + enemy.ticksActive / 4}px`,
                height: `${25 + enemy.ticksActive / 4}px`,
                borderRadius: `${enemy.ticksActive / 6}px`
            })

            if(enemy.ticksActive > 200) {
                for(let i = 0; i < DeBread.randomNum(20,30); i++) {
                    createProjectile(
                        1,
                        [...enemy.data.pos],
                        DeBread.randomNum(0,Math.PI*2,10),
                        {
                            damage: DeBread.randomNum(10,30),
                            speed: DeBread.randomNum(2,10),
                            speedDiv: 1.05,
                            size: DeBread.randomNum(7,15),
                            range: DeBread.randomNum(75,100),
                        },
                        [player.elem],
                    )
                }
                
                enemy.data.kill()
            }
        }
    },
    nucliest: {
        name: 'Nucliest',
        desc: 'A stationary enemy that fires radioactive bouncy ammo.',
        color: [151, 240, 91],
        size: 50,
        health: 500,
        speed: 0,
        credits: 40,
        mounted: true,
        regen: -0.5,
        
        projectile: {
            cooldown: 20,
            size: 10,
            damage: 10,
            speed: 6,
            radiationSize: 50,
            range: 100,
            bounces: 1,

            poisonFieldChance: 75,
            poisonFieldSize: 50,
            poisonFieldDmgPercent: 50,
            poisonFieldTicks: 10,
            poisonFieldColor: [151,240,91],
            poisonFieldTarget: [player.elem]
        },

        poisonField: {
            size: 50,
            damage: 25,
            rate: 10,
        },

        onDeath: enemy => {
            createPoisonField([...enemy.data.centerPos],100,10,10,10,[player.elem],[151,240,91])
        }
    },
    erraticist: {
        name: 'Erraticist',
        desc: 'A fast moving enemy that fires splitting projectiles.',
        color: [255, 43, 153],
        size: 50,
        health: 500,
        speed: 2,
        credits: 50,
        
        projectile: {
            cooldown: 75,
            size: 10,
            damage: 10,
            speed: 6,
            range: 50,
            bounces: 1,
            speedDiv: 1.05,

            split: 3,
            splits: 2,
        },
    },
    behemoth: {
        name: 'Behemoth',
        desc: 'A very large, slow moving enemy that deals massive melee damage.',
        color: [84, 117, 83],
        size: 125,
        health: 2500,
        speed: 1,
        credits: 75,
        meleeDamage: 100,
    },
    dummy: {
        name: 'Dummy',
        desc: '<em style="color: grey;">Sandbox only</em><br>Has infinite health and displays total damage taken.',
        color: [255,218,169],
        credits: Infinity,
        size: 50,
        health: Infinity,
        speed: 0.0000000001,
        noKillBonus: true,
    },
    weakDummy: {
        name: 'Weak Dummy',
        desc: '<em style="color: grey;">Sandbox only</em><br>Has 10 health and displays total damage taken.',
        color: [146,94,78],
        credits: Infinity,
        size: 50,
        health: 10,
        speed: 0.0000000001,
        noKillBonus: true,
    },
    mountedDummy: {
        name: 'Mounted Dummy',
        desc: '<em style="color: grey;">Sandbox only</em><br>Same as the dummy, but does not have any collision.',
        color: [160,129,88],
        credits: Infinity,
        size: 50,
        health: Infinity,
        speed: 0,
        mounted: true,
        noKillBonus: true,
    },
    mountedWeakDummy: {
        name: 'Mounted Weak Dummy',
        desc: '<em style="color: grey;">Sandbox only</em><br>Same as the dummy, but does not have any collision and has 10 HP.',
        color: [160,129,88],
        credits: Infinity,
        size: 50,
        health: 10,
        speed: 0,
        mounted: true,
        noKillBonus: true,
    },
    movingDummy: {
        name: 'Moving dummy',
        desc: '<em style="color: grey;">Sandbox only</em><br>Has infinite health and moves.',
        color: [211,187,156],
        credits: Infinity,
        size: 50,
        health: Infinity,
        speed: 2,
        noKillBonus: true,
    },
    nerfSentry: {
        name: 'Nerf Sentry',
        desc: '<em style="color: grey;">Sandbox only</em><br>Same as the dummy, but fires projectiles that doesn\'t deal any damage.',
        color: [160,129,88],
        credits: Infinity,
        size: 50,
        health: Infinity,
        speed: 0,
        noKillBonus: true,

        projectile: {
            cooldown: 100,
            size: 10,
            damage: 0,
            speed: 2,
        },
    },
    mountedExplosive: {
        name: 'Mounted Explosive',
        desc: '<em style="color: grey;">Sandbox only</em><br>Creates an explosion when damaged.',
        color: [75,0,0],
        size: 40,
        health: 1,
        speed: 0,
        mounted: true,
        credits: Infinity,
        noKillBonus: true,

        explosive: {
            size: 150,
            damage: 75,
            impact: false,
        }
    },
    debreadCube: {
        name: 'DeBread Cube',
        desc: '<em style="color: grey;">Sandbox only</em><br>Run',
        texture: 'debreadCube.gif',
        color: [244, 175, 84],
        size: 75,
        health: 7777,
        speed: 3,
        credits: Infinity,
        poor: true,
        useBossBar: true,

        projectile: {
            cooldown: 25,
            size: 15,
            damage: 50,
            speed: 10,

            magnetStrength: 1,
            splits: 2,
            split: 5,

            explosionSize: 100,

            poisonField: {
                size: 50,
                damage: 10,
                rate: 10,
            }
        },

        poisonField: {
            size: 125,
            damage: 25,
            rate: 10,
        },
    },
    walfling: {
        name: 'Walfling',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'walfling.png',
        color: [156, 156, 156],
        size: 32,
        health: 50,
        regen: -0.25,
        credits: Infinity,

        projectile: {
            cooldown: 50,
            size: 10,
            speed: 7,
            damage: 10,
        },

        onDeath: enemy => {
            createExplosion([...enemy.data.centerPos], 100, 100, 25, false, [[156,156],[156,156],[156,156]])
        }
    },
    bird: {
        name: 'Chud Chip',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'chudChip.gif',
        color: [252, 243, 193],
        size: 34,
        health: 25,
        credits: Infinity,
        meleeDamage: 15,

        tick: enemy => {
            const dx = player.centerPos[0] - enemy.data.centerPos[0]
            const dy = player.centerPos[1] - enemy.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            enemy.data.dirVels.push({
                speed: 0.75,
                angle: angle,
                div: 1.025
            })
        }
    },
    tutorialistServant: {
        name: 'Tutorialist Servant',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'tutorialist/tutorialistServant0Portrait.png',
        textureSheet: 'tutorialist/tutorialistServant0.png',
        color: [0,0,0],
        size: 36,
        health: 75,
        regen: -0.25,
        credits: Infinity,
        noDeathParticles: true,

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            boss.data.dirVels.push({
                speed: 0.75,
                angle: angle,
                div: 1.05
            })
        },

        onDeath: enemy => {
            const explodingData = enemies.explodingTutorialistServant
            explodingData.texture = `tutorialist/tutorialistServant${enemy.data.servantType ?? 0}Explode.png`

            spawnEnemy([...enemy.data.pos], enemies.explodingTutorialistServant,0,0)
        }
    },
    tammyDeath: {
        name: 'Tammy Death',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'tammyDie.png',
        size: 36,
        health: 1e300,
        weight: Infinity,
        credits: Infinity,
        color: [76, 81, 128],
        finishBossWave: true,
        noKillBonus: true,
        hideHealthbar: true,

        tick: enemy => {
            if(enemy.data.ticksActive <= 50) {
                if(enemy.data.ticksActive !== 50) {
                    enemy.style.translate = `${DeBread.randomNum(-5,5)}px 0`
                } else {
                   enemy.style.translate = `0 0` 
                }

                if(enemy.data.ticksActive % 3 === 0) {
                    createParticle(
                        1,
                        [...enemy.data.centerPos],
                        5,
                        1.1,
                        DeBread.randomNum(0,Math.PI*2,10),
                        10,
                        1.25,
                        50,
                        {
                            color: 'red'
                        }
                    )
                }
            } else if(enemy.data.ticksActive === 75) {
                enemy.data.kill()
            }

            enemy.data.ticksActive = (enemy.data.ticksActive ?? 0) + 1 
        },

        onDeath: enemy => {
            if(characters[saveData.selectedCharacter].tagList.some(tag => tag.text === 'Plinkel Pack')) {
                getAchievement('Unc')
            }
        }
    },
    tanaDeath: {
        name: 'Tana Death',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'tanaPortrait.png',
        size: 36,
        health: 1e300,
        weight: Infinity,
        credits: Infinity,
        color: [66, 191, 232],
        finishBossWave: true,
        noKillBonus: true,
        noDeathParticles: true,
        hideHealthbar: true,

        onSpawn: enemy => {
            enemy.ticksActive = 0
            enemy.visibility = 1
        },

        tick: enemy => {
            if(enemy.ticksActive === 0) {
                const shine = document.createElement('div')
                shine.classList.add('entity')
                shine.ticksActive = 0
                addStyles(shine, {
                    position: 'absolute',
                    width: '192px',
                    height: '192px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/lisaShine.png)',
                    backgroundSize: '2112px 192px',
                    zIndex: '7',
                    left: enemy.data.centerPos[0]+'px',
                    top: enemy.data.centerPos[1]+'px'
                })
    
                doge('area').append(shine)
    
                DeBread.playSound('audio/lisa-Gotta Die Sometime.wav')
                DeBread.playSound('audio/lisa-Skill1.ogg')

                shine.tick = () => {
                    shine.style.backgroundPosition = `-${192*Math.floor(shine.ticksActive)}px, 0`
    
                    if(shine.ticksActive === 9) {
                        DeBread.playSound('audio/lisa-Flash2.ogg',1.5)
                    }

                    if(shine.ticksActive > 10) {
                        shine.remove()
                    }
    
                    shine.ticksActive = DeBread.round(shine.ticksActive + 0.25, 2)
                }
            }

            if(enemy.ticksActive === 67) {
                const explosion = document.createElement('div')
                explosion.classList.add('entity')
                explosion.ticksActive = 0
                addStyles(explosion, {
                    position: 'absolute',
                    width: '96px',
                    height: '96px',
                    translate: '-50% -50%',
                    backgroundImage: 'url(graphics/lisaExplode.png)',
                    backgroundSize: '288px 96px',
                    zIndex: '7',
                    left: enemy.data.centerPos[0]+'px',
                    top: enemy.data.centerPos[1]-40+'px'
                })
    
                doge('area').append(explosion)

                DeBread.playSound('audio/lisa-Fire9.ogg')
                DeBread.playSound('audio/lisa-woosh2.ogg')
    
    
                explosion.tick = () => {
                    explosion.style.backgroundPosition = `-${96*Math.floor(explosion.ticksActive / 4)}px, 0`

                    if(explosion.ticksActive > 11) {
                        explosion.remove()
                    }
    
                    explosion.ticksActive++
                }
            }

            if(enemy.ticksActive > 75) {
                enemy.visibility -= 0.05
            }

            enemy.style.opacity = enemy.visibility

            if(enemy.visibility <= -0.25) {
                enemy.data.kill()
            }

            enemy.ticksActive++
        },

        onDeath: enemy => {
            if(saveData.selectedCharacter === 'lorna') {
                getAchievement('Divorce')
            }

            if(characters[saveData.selectedCharacter].tagList.some(tag => tag.text === 'Plinkel Pack')) {
                getAchievement('Unc')
            }
        }
    },
    ashtonDeath: {
        name: 'Ashton Death',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'ashtonPortrait.png',
        size: 36,
        health: 1e300,
        weight: Infinity,
        credits: Infinity,
        color: [76, 119, 128],
        finishBossWave: true,
        hideHealthbar: true,
        noKillBonus: true,

        onSpawn: enemy => {
            createNotification('Fuck i forgot to finish this','shit')
            enemy.ticksActive = 0
        },

        tick: enemy => {
            if(enemy.ticksActive > 100) {
                enemy.data.kill()
            }

            enemy.ticksActive++
        },

        onDeath: enemy => {
            if(characters[saveData.selectedCharacter].tagList.some(tag => tag.text === 'Plinkel Pack')) {
                getAchievement('Unc')
            }
        }
    },
    explodingTutorialistServant: {
        name: 'Tutorialist Servant (exploding)',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'tutorialist/tutorialistServant0Explode.png',
        size: 36,
        health: 5000000,
        regen: -100000,
        weight: 0.25,
        credits: Infinity,
        hideLevel: true,
        color: [255,255,255],

        onDeath: enemy => {
            createExplosion([...enemy.data.centerPos],100,50,50,false,[[255,255],[255,255],[255,255]])
            for(let i = 0; i < 10; i++) {
                const projData = {
                    damage: 25,
                    size: 10,
                    speed: 10,
                }
                createProjectile(1,[...enemy.data.centerPos],(Math.PI * 2 / 10) * i, projData, [player.elem], enemy.data)
            }
        },

        onSpawn: enemy => {
            enemy.ticksActive = 0
        },

        tick: enemy => {
            const shake = enemy.ticksActive / 4
            enemy.style.translate = `calc(-50% + ${DeBread.randomNum(-shake,shake)}px) calc(-50% + ${DeBread.randomNum(-shake,shake)}px)`
            enemy.ticksActive++
        }
    },
    tutorialistDeath: {
        name: 'Tutorialist Death',
        desc: '<em style="color: grey;">Sandbox only</em>',
        texture: 'tutorialist/prepare.png',
        size: 36,
        health: 2147483647,
        mounted: true,
        credits: Infinity,
        hideLevel: true,
        color: [255,255,255],
        finishBossWave: true,
        noKillBonus: true,
        hideHealthbar: true,

        onSpawn: enemy => {
            enemy.ticksActive = 0

            enemy.implosion = document.createElement('div')
            enemy.implosion.classList.add('entity')
            addStyles(enemy.implosion, {
                position: 'absolute',
                borderRadius: '50%',
                boxShadow: '0px 0px 10px white',
                translate: '-50% -50%',
                width: '500px',
                height: '500px',
                left: enemy.data.centerPos[0]+'px',
                top: enemy.data.centerPos[1]+'px'
            })
            doge('area').append(enemy.implosion)
        },
        
        tick: enemy => {
            enemy.ticksActive++

            if(enemy.ticksActive < 140) {
                const shakeAmount = enemy.ticksActive / 25
                enemy.style.translate = `calc(-50% + ${DeBread.randomNum(-shakeAmount,shakeAmount,10)}px) calc(-50% + ${DeBread.randomNum(-shakeAmount,shakeAmount,10)}px)`
    
                const randomParticleAngle = DeBread.randomNum(0,Math.PI*2,10)
                const particleDistance = 250

                player.combo += 0.25
    
                // createParticle(
                //     1,
                //     [
                //         Math.cos(randomParticleAngle) * particleDistance + enemy.data.centerPos[0],
                //         Math.sin(randomParticleAngle) * particleDistance + enemy.data.centerPos[1]
                //     ],
                //     1,
                //     0.99,
                //     randomParticleAngle + Math.PI,
                //     1,
                //     0.99,
                //     125,
                //     {
                //         color: 'white'
                //     }
                // )
    
                addStyles(enemy.implosion, {
                    width: 500 - Math.pow(enemy.ticksActive,1.25)+'px',
                    height: 500 - Math.pow(enemy.ticksActive,1.25)+'px',
                    opacity: enemy.ticksActive / 100
                })
            }

            if(enemy.ticksActive === 140) {
                enemy.style.translate = `-50% -50%`
                enemy.implosion.remove()
            }

            if(enemy.ticksActive === 175) {
                enemy.style.backgroundImage = 'url(graphics/enemies/tutorialist/explode.png)'
                createExplosion([...enemy.data.centerPos], 250, 0, 100, false, [[0,0],[0,0],[0,0],0])

                enemy.beamContainer = document.createElement('div')
                enemy.beamContainer.classList.add('entity')
                addStyles(enemy.beamContainer, {
                    position: 'absolute',
                    translate: '-50% 0',
                    height: '1024px',
                    width: '256px',
                    left: enemy.data.centerPos[0]+'px',
                    top: enemy.data.centerPos[1]-1024+'px',
                    zIndex: '10',
                    backgroundImage: 'url(graphics/enemies/tutorialist/beam.png)',
                    backgroundSize: 'cover'
                })

                doge('area').append(enemy.beamContainer)
            }

            if(enemy.ticksActive >= 175) {
                if(enemy.ticksActive % 20 === 0) {
                    const projData = {
                        damage: 10,
                        size: 20,
                        speed: 8 * player.stats.enemy.speedMult,
                    }

                    let randomOffset = DeBread.randomNum(0,Math.PI*2,10)
                    for(let i = 0; i < 10; i++) {
                        createProjectile(1,[...enemy.data.centerPos],(Math.PI * 2 / 10) * i + randomOffset, projData, [player.elem], enemy.data)
                    }
                }  

                for(let i = 0; i < 5; i++) {
                    createParticle(
                        1,
                        [...enemy.data.centerPos],
                        DeBread.randomNum(20,30,10),
                        1.1,
                        DeBread.randomNum(0,Math.PI*2,10),
                        5,
                        1.1,
                        100,
                        {
                            color: 'white'
                        }
                    )
                }

                const shakeAmount = 2
                enemy.style.translate = `calc(-50% + ${DeBread.randomNum(-shakeAmount,shakeAmount,10)}px) calc(-50% + ${DeBread.randomNum(-shakeAmount,shakeAmount,10)}px)`
                enemy.beamContainer.style.scale = `${DeBread.randomNum(0.9,1.1,10)} 1`
                
                enemy.beamContainer.style.filter = `drop-shadow(0px 0px ${(enemy.ticksActive - 175) / 25}px white)`
                enemy.style.filter = `brightness(${(enemy.ticksActive - 175) / 25 + 1}) drop-shadow(0px 0px ${(enemy.ticksActive - 175) / 25}px white)`

                getStyle(styles.ascent)
            }
            
            if(enemy.ticksActive >= 500) {
                enemy.data.kill()
                createExplosion([...enemy.data.centerPos], 250, 0, 100, false, [[255,255],[255,255],[255,255],255])

                getStyle({
                    text: 'God Kill',
                    baseAmnt: 77777,
                    comboBoost: 7777,
                })
            }
        },

        onDeath: enemy => {
            enemy.implosion?.remove()
            enemy.beamContainer?.remove()

            getAchievement('The_End')
            getAchievement(`${saveData.selectedCharacter}_Perfection`, () => {
                if(!saveData.stats.charactersBeaten.includes(saveData.selectedCharacter)) {
                    saveData.stats.charactersBeaten.push(saveData.selectedCharacter)
                }
            })

            let allCharactersBeaten = true
            for(const key in characters) {
                if(!saveData.stats.charactersBeaten.includes(key)) {
                    allCharactersBeaten = false
                }
            }

            if(allCharactersBeaten) {
                getAchievement('Character_Completionist')
            }

            if(saveData.selectedCharacter === 'debread' && saveData.selectedChallenges.includes('spooky') && saveData.selectedChallenges.length === 1) {
                getAchievement('Spooky')   
            }

            player.stats.player.obscuredHealth = Math.max(player.stats.player.obscuredHealth-1,0)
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
                    createFloorItem([...enemy.data.centerPos], randomKey, randomItem)
                }
            }

            player.bossAreaSize = Math.max(player.bossAreaSize - 1,0)
            updateArea()
        }
    }
}

const minibosses = {
    // testBoss: {
    //     name: 'Test Boss',
    //     desc: 'Boss used for testing!',
    //     health: 1000,
    //     size: 100,
    //     color: [100, 100, 100],
    //     boss: true,
    //     miniboss: true,
    //     weight: 5,
    //     texture: 'testBossNormal.png',

    //     moves: [
    //         { //Dash
    //             duration: 25,
    //             do: boss => {
    //                 boss.style.backgroundImage = 'url(graphics/enemies/testBossDash.png)'

    //                 const playerAngle = Math.atan2(
    //                     player.centerPos[1] - boss.data.centerPos[1],
    //                     player.centerPos[0] - boss.data.centerPos[0]
    //                 )

    //                 boss.data.dirVels.push({
    //                     speed: 15 * player.stats.enemy.speedMult,
    //                     angle: playerAngle,
    //                     div: 1.1
    //                 })
    //             }
    //         },
    //         { //Fire
    //             duration: 25,
    //             do: boss => {
    //                 boss.style.backgroundImage = 'url(graphics/enemies/testBossNormal.png)'
    //                 const projPos = [boss.data.pos[0] + (boss.data.size)/2, boss.data.pos[1] + (boss.data.size)/2]
    //                 const projAngle = Math.atan2(
    //                     projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
    //                     projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
    //                 )

    //                 const projData = {
    //                     damage: 50,
    //                     size: 25,
    //                     speed: 7 * player.stats.enemy.speedMult,
    //                 }

    //                 createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
    //             }
    //         },
    //         { //Burst
    //             duration: 125,
    //             do: boss => {
    //                 boss.style.backgroundImage = 'url(graphics/enemies/testBossBurstCharge.png)'

    //                 createTimeout(() => {
    //                     const projData = {
    //                         damage: 50,
    //                         size: 20,
    //                         speed: 10 * player.stats.enemy.speedMult,
    //                     }

    //                     for(let i = 0; i < 10; i++) {
    //                         createProjectile(1,[...boss.data.centerPos],(Math.PI * 2 / 10) * i, projData, [player.elem], boss.data)
    //                     }

    //                     boss.style.backgroundImage = 'url(graphics/enemies/testBossBurst.png)'
    //                 }, 75)
    //             }
    //         }
    //     ]
    // },
    sasha: {
        name: 'SASHA',
        desc: 'Run.',
        health: 750,
        size: 36,
        color: [91, 73, 57],
        boss: true,
        miniboss: true,
        weight: 0.1,
        speed: 0,
        texture: 'sashaPortrait.png',
        textureSheet: 'sasha.png',
        phases: 2,

        generalMoveRequirement: boss => {
            return !boss.isAnimating
        },

        onSpawn: boss => {
            boss.isAnimating = false
        },

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            if(!boss.isAnimating) {
                boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`
            }

            if(!boss.isAnimating) {
                boss.data.dirVels.push({
                    speed: 0.75 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle,
                    div: 1.05
                })
            }

            if(boss.data.phase === 2) {
                createParticle(
                    1,
                    [...boss.data.centerPos],
                    10,
                    1.25,
                    DeBread.randomNum(0,Math.PI*2,10),
                    5,
                    1.25,
                    50,
                    {
                        color: 'red'
                    }
                )
            }
        },

        onDamage: (boss, silent) => {
            if(boss.data.health > 0) {
                const beforePhase = boss.data.phase
                let currentPhase = 2 - Math.floor(2 * (boss.data.health / boss.data.maxHealth))
                boss.data.phase = currentPhase

                if(beforePhase !== currentPhase) {
                    if(currentPhase === 2) {
                        boss.isAnimating = true

                        const texture = boss.querySelector('.enemyTextureContainer').querySelector('img')
                        texture.src = 'graphics/enemies/sashaPrepare.png'
                        addStyles(texture, {
                            width: '36px',
                            height: '36px',
                            translate: '0 0'
                        })

                        boss.data.timeouts.push(createTimeout(() => {
                            createExplosion([...boss.data.centerPos], 250, 0, 100, false, [[0,255],[0,0],[0,0],0.25])
                            boss.isAnimating = false

                            texture.src = 'graphics/enemies/sasha.png'
                            addStyles(texture, {
                                width: '340px',
                                height: '74px',
                            }) 
                        }, 100))
                    }
                }
            }
        },

        moves: [
            [ //Phase 1
                { //Dash
                    duration: 50,
                    do: boss => {
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.centerPos[1],
                            player.centerPos[0] - boss.data.centerPos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle,
                            div: 1.1
                        })
                    }
                },
                { //Fire
                    duration: 25,
                    do: boss => {
                        const projPos = [...boss.data.pos]
                        const projAngle = Math.atan2(
                            projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                            projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                        )
    
                        const projData = {
                            damage: 50,
                            size: 25,
                            speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                        }
    
                        createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
                    }
                },
                { //Burst
                    duration: 125,
                    do: boss => {
                        const projData = {
                            damage: 50,
                            size: 20,
                            speed: 8 * player.stats.enemy.speedMult * boss.data.speedMult,
                        }
    
                        createExplosion([...boss.data.centerPos], 250, 0, 100, false, [[0,0],[0,0],[0,0],0])
                        for(let i = 0; i < 10; i++) {
                            createProjectile(1,[...boss.data.centerPos],(Math.PI * 2 / 10) * i, projData, [player.elem], boss.data)
                        }
                    }
                }
            ],
            [ //Phase 2
                { //Dash
                    duration: 75,
                    do: boss => {
                        for(let i = 0; i < 3; i++) {
                            boss.data.timeouts.push(createTimeout(() => {
                                const playerAngle = Math.atan2(
                                    player.centerPos[1] - boss.data.centerPos[1],
                                    player.centerPos[0] - boss.data.centerPos[0]
                                )
            
                                boss.data.dirVels.push({
                                    speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                                    angle: playerAngle,
                                    div: 1.1
                                })
                            }, 25 * i))
                        }
                    }
                },
                { //Burst
                    duration: 125,
                    do: boss => {
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.centerPos[1],
                            player.centerPos[0] - boss.data.centerPos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 50 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle + Math.PI,
                            div: 1.1
                        })

                        boss.data.timeouts.push(createTimeout(() => {
                            for(let i = 0; i < 3; i++) {
                                boss.data.timeouts.push(createTimeout(() => {
                                    const randomAngleOffset = DeBread.randomNum(0,Math.PI*2,10)
                                    const projData = {
                                        damage: 50,
                                        size: 20,
                                        speed: 4 * player.stats.enemy.speedMult * boss.data.speedMult,
                                    }
    
                                    for(let i = 0; i < 10; i++) {
                                        createProjectile(1,[...boss.data.centerPos],(Math.PI * 2 / 10) * i + randomAngleOffset, projData, [player.elem], boss.data)
                                    }
                                }, 25 * i) * player.stats.enemy.speedMult)
                            }
                        }, 25))
                    }
                }
            ]
        ]
    },
    jake: {
        name: 'JAKE',
        desc: 'Lover of peppers.',
        health: 1000,
        size: 36,
        color: [231, 219, 205],
        boss: true,
        miniboss: true,
        speed: 0,
        texture: 'jakePortrait.png',
        textureSheet: 'jake.png',

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`
        },

        moves: [
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })
                }
            },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 50,
                        size: 25,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                        poisonFieldChance: 100,
                        poisonFieldSize: 100,
                        poisonFieldTicks: 5,
                        poisonFieldDmgPercent: 40,
                        poisonFieldColor: [255,0,0],
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
                }
            },
            { //Burst
                duration: 125,
                do: boss => {
                    const projData = {
                        damage: 50,
                        size: 20,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                        speedDiv: 1.01,
                        range: 50,
                        poisonFieldChance: 100,
                        poisonFieldSize: 100,
                        poisonFieldTicks: 5,
                        poisonFieldDmgPercent: 40,
                        poisonFieldColor: [255,0,0],
                        bounces: 2,
                        magnetStrength: 0.5,
                    }

                    createExplosion([...boss.data.centerPos], 250, 0, 100, false, [[0,0],[0,0],[0,0],0])
                    for(let i = 0; i < 6; i++) {
                        createProjectile(1,[...boss.data.centerPos],(Math.PI * 2 / 6) * i, projData, [player.elem], boss.data)
                    }
                }
            },
            { //Mitosis
                duration: 125,
                do: boss => {
                    const jakeling = {...minibosses.jake}
                    jakeling.name = 'Jakeling'
                    jakeling.boss = false

                    spawnEnemy([...boss.data.pos],jakeling,0,0,{health: 25, regen: -0.1})
                }
            }
        ]
    },
    plonk: {
        name: 'PLONK',
        desc: 'PisS! ‼️',
        health: 1000,
        size: 36,
        color: [97, 104, 58],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.25,
        texture: 'plonkPortrait.png',
        textureSheet: 'plonk.png',

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            boss.data.dirVels.push({
                speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                angle: angle,
                div: 1.05
            })
        },

        onDeath: boss => {
            if(DeBread.randomNum(1,100) === 1) {
                createFloorItem([...boss.data.centerPos],'used_needle',upgrades[4].used_needle)
            }

            if(characters[saveData.selectedCharacter].tagList.some(tag => tag.text === 'Plinkel Pack')) {
                getAchievement('Unc')
            }
        },

        moves: [
            { //Dash
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle + (Math.PI * [-1,1][DeBread.randomNum(0,1)]) / 2,
                        div: 1.1
                    })
                }
            },
            { //Spray
                duration: 50,
                do: boss => {
                    for(let i = 0; i < 10; i++) {
                        boss.data.timeouts.push(createTimeout(() => {
                            const projPos = [...boss.data.pos]
                            const projAngle = Math.atan2(
                                projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                                projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                            )

                            const projData = {
                                damage: 10,
                                size: 10,
                                speed: 7 * player.stats.enemy.speedMult * boss.data.speedMult,
                                poisonFieldChance: 100,
                                poisonFieldSize: 25,
                                poisonFieldTicks: 3,
                                poisonFieldDmgPercent: 25,
                                poisonFieldColor: [186, 161, 39],
                            }

                            createProjectile(1, [...projPos], projAngle + DeBread.randomNum(-1,1,10), projData, [player.elem], boss.data)
                        }, i*2))
                    }
                }
            },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 75,
                        size: 50,
                        speed: 5 * player.stats.enemy.speedMult * boss.data.speedMult,
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: projAngle,
                        div: 1.1
                    })
                }
            },
        ]
    },
    ashton: {
        name: 'ASHTON',
        desc: 'Stay away',
        health: 1000,
        size: 36,
        color: [76, 119, 128],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.25,
        texture: 'ashtonPortrait.png',
        textureSheet: 'ashton.png',
        noTargetCollision: true,
        noDeathParticles: true,
        noKillBonus: true,

        onSpawn: boss => {
            boss.data.isHoldingPlayer = false
            boss.data.holdPlayerDate = 51
            boss.data.randomTargetPos = [0,0]
        },

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            if(isColliding(boss, player.elem) && !boss.data.isHoldingPlayer && e.gameUpdates - boss.data.holdPlayerDate > 50) {
                boss.data.isHoldingPlayer = true
                boss.data.holdPlayerDate = e.gameUpdates

                boss.data.randomTargetPos = [DeBread.randomNum(0,doge('area').offsetHeight),DeBread.randomNum(0,doge('area').offsetWidth)]

                player.elem.style.zIndex = '9999'
            }

            if(boss.data.isHoldingPlayer) {
                player.pos = [boss.data.pos[0] - boss.offsetWidth / 2, boss.data.pos[1] - player.stats.player.size]
                const angle = Math.atan2(
                    boss.data.randomTargetPos[1] - boss.data.centerPos[1],
                    boss.data.randomTargetPos[0] - boss.data.centerPos[0]
                )

                boss.data.dirVels.push({
                    speed: 1 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle,
                    div: 1.1
                })

                if(e.gameUpdates - boss.data.holdPlayerDate > 50) {
                    boss.data.isHoldingPlayer = false
                    boss.data.holdPlayerDate = e.gameUpdates
                    player.elem.style.zIndex = '3'

                    const randomAngle = DeBread.randomNum(0,Math.PI*2,10)

                    player.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: randomAngle,
                        div: 1.1
                    })

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: randomAngle + Math.PI,
                        div: 1.1
                    })

                    player.applyStatusEffect('headache',250,'add')
                }
            } else {
                boss.data.dirVels.push({
                    speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle,
                    div: 1.05
                })
            }
        },

        onDeath: boss => {
            player.elem.style.zIndex = '3'

            spawnEnemy(
                boss.data.pos,
                enemies.ashtonDeath,
                0,
                0
            )
        },

        generalMoveRequirement: boss => {
            return !boss.data.isHoldingPlayer && boss.data.holdPlayerDate > 50
        },

        moves: [
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })
                }
            },
            { //Shotgun shot
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        boss.data.centerPos[1] - player.centerPos[1],
                        boss.data.centerPos[0] - player.centerPos[0]
                    )
                    const projData = {
                        damage: 20,
                        size: 10,
                        speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                        range: 30,
                        grow: -5,
                    }
                    
                    for(let i = 0; i < 5; i++) {
                        const t = (i - (5 - 1) / 2)
                        const offset = (t / 5) * Math.PI / 12
    
                        createProjectile(1, [...boss.data.centerPos], playerAngle + offset, projData, [player.elem], boss.data)
                    }
                }
            }
        ]
    },
    tammy: {
        name: 'TAMMY',
        desc: '',
        health: 1000,
        size: 36,
        color: [76, 81, 128],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 2,
        texture: 'tammyPortrait.png',
        textureSheet: 'tammy.png',
        dontFinishBossWave: true,
        noDeathParticles: true,

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            if(Math.sqrt(dx*dx+dy*dy) > 250) {
                boss.data.dirVels.push({
                    speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle,
                    div: 1.10
                })
            } else {
                boss.data.dirVels.push({
                    speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle+((Math.PI/2)*boss.data.movementDir),
                    div: 1.10
                })
            }
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
        },

        onDeath: boss => {
            spawnEnemy([...boss.data.pos],enemies.tammyDeath,0,0)
        },

        moves: [
            { //Change movement direction
                duration: 25,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            // { //Dash
            //     duration: 25,
            //     do: boss => {
            //         const playerAngle = Math.atan2(
            //             player.centerPos[1] - boss.data.centerPos[1],
            //             player.centerPos[0] - boss.data.centerPos[0]
            //         )

            //         boss.data.dirVels.push({
            //             speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
            //             angle: playerAngle + (Math.PI * [-1,1][DeBread.randomNum(0,1)]) / 2,
            //             div: 1.1
            //         })
            //     }
            // },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 15,
                        size: 10,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)

                    boss.data.dirVels.push({
                        speed: 5 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: projAngle,
                        div: 1.1
                    })
                }
            },
            { //Triple fire
                duration: 50,
                do: boss => {
                    for(let i = 0; i < 3; i++) {
                        boss.data.timeouts.push(createTimeout(() => {
                            const projPos = [...boss.data.pos]
                            const projAngle = Math.atan2(
                                projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight + DeBread.randomNum(-75,75)),
                                projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth + DeBread.randomNum(-75,75)),
                            )
        
                            const projData = {
                                damage: 15,
                                size: 10,
                                speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                            }
        
                            createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
        
                            boss.data.dirVels.push({
                                speed: 5 * player.stats.enemy.speedMult * boss.data.speedMult,
                                angle: projAngle,
                                div: 1.1
                            })
                        }, 10 * i))
                    }
                }
            },
        ]
    },
    tana: {
        name: 'TANA',
        desc: '',
        health: 800,
        size: 36,
        color: [66, 191, 232],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.5,
        texture: 'tanaPortrait.png',
        textureSheet: 'tana.png',
        noDeathParticles: true,
        dontFinishBossWave: true,

        onDeath: boss => {
            spawnEnemy([...boss.data.pos],enemies.tanaDeath,0,0)
        },

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            if(boss.data.isKiting) {
                const kiteAngle = Math.atan2(
                    (player.centerPos[1] + boss.data.kitingRef[1]) - boss.data.centerPos[1],
                    (player.centerPos[0] + boss.data.kitingRef[0]) - boss.data.centerPos[0],
                )

                boss.data.dirVels.push({
                    speed: 1 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: kiteAngle,
                    div: 1.25
                })

                if(e.gameUpdates % 1 === 0) {
                    for(let i = 0; i < 5; i++) {
                        createParticle(
                            1,
                            [...boss.data.centerPos],
                            DeBread.randomNum(3,5,10),
                            1.1,
                            Math.PI * DeBread.randomNum(0,1) + DeBread.randomNum(-0.1,0.1,10),
                            5,
                            1.1,
                            25,
                            {
                                color: 'rgba(255,255,255,0.25)'
                            }
                        )
                    }
                }
            } else {
                if(Math.sqrt(dx*dx+dy*dy) > 250) {
                    boss.data.dirVels.push({
                        speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: angle,
                        div: 1.10
                    })
                } else {
                    boss.data.dirVels.push({
                        speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: angle+((Math.PI/2)*boss.data.movementDir),
                        div: 1.10
                    })
                }
            }
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
            boss.data.isKiting = false
            boss.data.kitingRef = [0,0]
            boss.data.kiteToggleDate = 0
        },

        moves: [
            { //Change movement direction
                duration: 0,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            { //Toggle kiting
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })

                    boss.data.timeouts.push(createTimeout(() => {
                        boss.data.isKiting = !boss.data.isKiting
                        boss.data.kiteToggleDate = e.gameUpdates

                        if(boss.data.isKiting) {
                            boss.data.kitingRef = [
                                boss.data.centerPos[0] - player.centerPos[0],
                                boss.data.centerPos[1] - player.centerPos[1]
                            ]
                        }
                    }, 20))
                },

                requirement: boss => {
                    return e.gameUpdates - boss.data.kiteToggleDate > 150
                }
            },
            { //Dash
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle + (Math.PI * [-1,1][DeBread.randomNum(0,1)]) / 2,
                        div: 1.1
                    })
                },

                requirement: boss => {
                    return boss.data.isKiting === false
                }
            },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 15,
                        size: 10,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)

                    if(!boss.data.isKiting) {
                        boss.data.dirVels.push({
                            speed: 5 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: projAngle,
                            div: 1.1
                        })
                    }
                }
            },
            { //Triple fire
                duration: 50,
                do: boss => {
                    for(let i = 0; i < 3; i++) {
                        boss.data.timeouts.push(createTimeout(() => {
                            const projPos = [...boss.data.pos]
                            const projAngle = Math.atan2(
                                projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight + DeBread.randomNum(-75,75)),
                                projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth + DeBread.randomNum(-75,75)),
                            )
        
                            const projData = {
                                damage: 15,
                                size: 10,
                                speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                            }
        
                            createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
        
                            if(!boss.data.isKiting) {
                                boss.data.dirVels.push({
                                    speed: 5 * player.stats.enemy.speedMult * boss.data.speedMult,
                                    angle: projAngle,
                                    div: 1.1
                                })
                            }
                        }, 10 * i))
                    }
                }
            },
        ]
    },
    walf: {
        name: 'WALF',
        desc: 'Don\'t let him step on the lego.',
        health: 1000,
        size: 36,
        color: [156, 156, 156],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.25,
        texture: 'walfPortrait.png',
        textureSheet: 'walf.png',

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            boss.data.dirVels.push({
                speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                angle: angle+((Math.PI/2)*boss.data.movementDir),
                div: 1.05
            })

            doge('area').querySelectorAll('.lego').forEach(lego => {
                if(isColliding(lego, boss) && lego.ticksActive > 10) {
                    const projData = {
                        damage: 50,
                        size: 20,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                    }

                    for(let i = 0; i < 10; i++) {
                        createProjectile(1,[...boss.data.centerPos],(Math.PI * 2 / 10) * i, projData, [player.elem], boss.data)
                    }

                    lego.destroy()
                }
            })
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
        },

        onDeath: boss => {
            doge('area').querySelectorAll('.lego').forEach(lego => {lego.destroy()})
        },

        moves: [
            { //Change movement direction
                duration: 0,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            { //Walfling
                duration: 50,
                do: boss => {
                    spawnEnemy([...boss.data.pos],enemies.walfling,0,0)
                }
            },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 50,
                        size: 25,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
                }
            },
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })
                }
            },
            { //Lego
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    const lego = document.createElement('div')
                    lego.classList.add('entity')
                    lego.classList.add('lego')
                    lego.ticksActive = 0
                    lego.pos = [...boss.data.centerPos]
                    lego.dirVels = [{
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    }]

                    addStyles(lego, {
                        width: '16px',
                        height: '8px',
                        backgroundImage: `url(graphics/enemies/lego${DeBread.randomNum(0,2)}.png)`,
                        backgroundSize: 'cover',
                        translate: '-50% -50%',
                        position: 'absolute',
                        left: lego.pos[0]+'px',
                        top: lego.pos[1]+'px'
                    })

                    lego.tick = () => {
                        for(let i = 0; i < lego.dirVels.length; i++) {
                            const dirVel = lego.dirVels[i]
                            lego.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                            lego.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
                
                            dirVel.speed /= dirVel.div
                            if(Math.abs(dirVel.speed) <= 0.1) {
                                lego.dirVels.splice(i, 1)
                            }
                        }

                        addStyles(lego, {
                            left: lego.pos[0]+'px',
                            top: lego.pos[1]+'px'
                        })

                        lego.ticksActive++

                        if(
                            lego.pos[0] > doge('area').offsetWidth ||
                            lego.pos[0] < 0 ||
                            lego.pos[1] > doge('area').offsetHeight ||
                            lego.pos[1] < 0 
                        ) {
                            lego.destroy()
                        }
                    }

                    lego.destroy = () => {
                        for(let i = 0; i < 10; i++) {
                            createParticle(0,[...lego.pos],5,1.1,DeBread.randomNum(0,Math.PI * 2, 10), 5, 1.1, 100, {color: 'white'})
                        }

                        lego.remove()
                    }

                    doge('area').append(lego)
                }
            }
        ]
    },
    phoenix: {
        name: 'PHOENIX',
        desc: 'DO NOT TOUCH!',
        health: 1000,
        size: 36,
        color: [230, 140, 52],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.25,
        texture: 'phoenixPortrait.png',
        textureSheet: 'phoenix.png',
        fireImmunity: true,

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            boss.data.dirVels.push({
                speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                angle: angle+((Math.PI/2)*boss.data.movementDir),
                div: 1.05
            })
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
        },

        moves: [
            { //Change movement direction
                duration: 0,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            { //Dash
                duration: 25,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle + (Math.PI * [-1,1][DeBread.randomNum(0,1)]) / 2,
                        div: 1.1
                    })
                }
            },
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })
                }
            },
            { //Spray
                duration: 50,
                do: boss => {
                    for(let i = 0; i < 10; i++) {
                        boss.data.timeouts.push(createTimeout(() => {
                            const projPos = [...boss.data.pos]
                            const projAngle = Math.atan2(
                                DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight) - projPos[1],
                                DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth) - projPos[0],
                            )

                            const fire = createFire([...boss.data.centerPos], 100, false)
                            fire.dirVels.push({
                                speed: DeBread.randomNum(10,25,10) * player.stats.enemy.speedMult * boss.data.speedMult,
                                angle: projAngle + DeBread.randomNum(-0.25,0.25,10),
                                div: 1.1
                            })
                        }, i*2))
                    }
                }
            },
            { //Fire
                duration: 50,
                do: boss => {
                    for(let i = 0; i < 2; i++) {
                        boss.data.timeouts.push(createTimeout(() => {
                            const projPos = [...boss.data.pos]
                            const projAngle = Math.atan2(
                                projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                                projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                            )

                            const projData = {
                                cooldown: 10,
                                damage: 25,
                                explosionSize: 100,
                                speed: DeBread.randomNum(5,20,10) * player.stats.enemy.speedMult * boss.data.speedMult,
                                size: 10,
                                speedDiv: 1.05,
                                range: 250,
                                fireyAmmo: true,
                            }

                            createProjectile(1, [...projPos], projAngle + DeBread.randomNum(-0.25,0.25,10), projData, [player.elem], boss.data)
                        }, i*10))
                    }
                }
            },
        ]
    },
    chip: {
        name: 'CHIP',
        desc: '',
        health: 1000,
        size: 36,
        color: [216, 152, 148],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.25,
        texture: 'chipPortrait.png',
        textureSheet: 'chip.png',

        creep: {
            size: 5,
            damage: 5,
            ticks: 25,
            tickRate: 10,
            tickRate: 2,
            color: [222, 247, 255]
        },

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            boss.data.dirVels.push({
                speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                angle: angle+((Math.PI/2)*boss.data.movementDir),
                div: 1.05
            })
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
        },

        moves: [
            { //Change movement direction
                duration: 0,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.1
                    })
                }
            },
            { //Bird (chud)
                duration: 150,
                do: boss => {
                    spawnEnemy([...boss.data.pos],enemies.bird,0,0)
                },
                requirement: boss => {
                    return elems.enemies.length < 3
                }
            },
            { //Fire
                duration: 50,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        cooldown: 10,
                        damage: 25,
                        speed: DeBread.randomNum(10,20,10) * player.stats.enemy.speedMult * boss.data.speedMult,
                        size: 20,
                        speedDiv: 1.1,
                        range: 30,

                        splits: 1,
                        split: 3,

                        poisonFieldChance: 100,
                        poisonFieldSize: 100,
                        poisonFieldTicks: 5,
                        poisonFieldDmgPercent: 40,
                        poisonFieldColor: [222, 247, 255],
                    }

                    createProjectile(1, [...projPos], projAngle + DeBread.randomNum(-0.25,0.25,10), projData, [player.elem], boss.data)
                }
            },
        ]
    },
    jaden: {
        name: 'JADEN',
        desc: '',
        health: 1250,
        size: 36,
        color: [178, 82, 102],
        boss: true,
        miniboss: true,
        speed: 0,
        weight: 0.5,
        texture: 'jadenPortrait.png',
        textureSheet: 'jaden.png',

        tick: boss => {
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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            if(boss.data.followingPlayer) {
                boss.data.dirVels.push({
                    speed: 0.5 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle,
                    div: 1.05
                })

                createParticle(
                    1,
                    [...boss.data.centerPos],
                    DeBread.randomNum(3,5,10),
                    1.1,
                    Math.PI * DeBread.randomNum(0,1) + DeBread.randomNum(-0.1,0.1,10),
                    5,
                    1.1,
                    25,
                    {
                        color: 'rgba(255,255,255,0.25)'
                    }
                )
            } else {
                boss.data.dirVels.push({
                    speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                    angle: angle+((Math.PI/2)*boss.data.movementDir),
                    div: 1.05
                })
            }
        },

        onSpawn: boss => {
            boss.data.movementDir = [-1,1][DeBread.randomNum(0,1)]
            boss.data.followingPlayer = false
            boss.data.lastHitPlayer = 0
        },

        onDeath: boss => {
            const random = DeBread.randomNum(1,100)
            if(random <= 2) {
                createFloorItem([...boss.data.centerPos],'sharp_ammo',upgrades[3].sharp_ammo)
            } else if(random <= 50) {
                createFloorItem([...boss.data.centerPos],'dagger',upgrades[1].dagger)
            }
        },

        onPlayerCollision: boss => {
            if(e.gameUpdates - boss.data.lastHitPlayer > 25) {
                player.isBleeding = true
                player.damage(20)
                boss.data.damage(-20)
                boss.data.lastHitPlayer = e.gameUpdates

                const popup = createPopupText('+20', [...boss.data.centerPos])
                popup.style.color = 'lime'
                popup.style.fontSize = '10px'
                doge('area').append(popup)

            }
        },

        moves: [
            { //Follow player toggle
                duration: 10,
                do: boss => {
                    boss.data.followingPlayer = !boss.data.followingPlayer
                }
            },
            { //Change movement direction
                duration: 0,
                do: boss => {
                    boss.data.movementDir = -boss.data.movementDir
                }
            },
            { //Dash
                duration: 50,
                do: boss => {
                    const playerAngle = Math.atan2(
                        player.centerPos[1] - boss.data.centerPos[1],
                        player.centerPos[0] - boss.data.centerPos[0]
                    )

                    boss.data.dirVels.push({
                        speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: playerAngle,
                        div: 1.05
                    })
                }
            },
            { //Fire
                duration: 25,
                do: boss => {
                    const projPos = [...boss.data.pos]
                    const projAngle = Math.atan2(
                        projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                        projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                    )

                    const projData = {
                        damage: 50,
                        size: 25,
                        speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                        heal: 25
                    }

                    createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
                }
            },
        ]
    },
    cancerous_rodent: {
        name: 'CANCEROUS RODENT',
        health: 20,
        size: 15,
        color: [0, 150, 0],
        boss: true,
        miniboss: true,
        speed: 0.5,
        weight: 100,
        dontFinishBossWave: true,

        moves: [
            {
                duration: 10,
                do: boss => {}
            }
        ],

        onDeath: boss => {
            createTimeout(() => {
                spawnEnemy(
                    [...boss.data.centerPos],
                    minibosses.very_cancerous_rodent,
                    Math.ceil(player.wave / 10),
                )
            }, 100)
        }
    },
    very_cancerous_rodent: {
        name: 'VERY CANCEROUS RODENT',
        health: 500,
        size: 50,
        color: [0,150,0],
        boss: true,
        miniboss: true,
        speed: 0.5,
        weight: 100,
        notNatural: true,

        poisonField: {
            size: 100,
            damage: 25,
            rate: 10,
        },

        moves: [
            {
                duration: 100,
                do: boss => {
                    for(let i = 0; i < 3; i++) {
                        createTimeout(() => {
                            const dx = boss.data.centerPos[0] - player.centerPos[0]
                            const dy = boss.data.centerPos[1] - player.centerPos[1]

                            const angle = Math.atan2(dy, dx)

                            const proj = createProjectile(
                                1,
                                [...boss.data.centerPos],
                                angle,
                                {
                                    size: 10,
                                    speed: 3,
                                    magnetStrength: 0.5,
                                    damage: 10,
                                    explosionSize: 100,
                                    radiationSize: 50,
                                    range: 250,
                                },
                                [player.elem]
                            )

                            proj.style.backgroundColor = 'rgb(0,150,0)'
                        }, i * 10)
                    }
                }
            }
        ]
    }
}

const bosses = {
    the_tutorialist: {
        name: 'THE TUTORIALIST',
        health: 15_000,
        size: 36,
        color: [255,255,255],
        boss: true,
        speed: 0,
        texture: 'tutorialist/tutorialistPortrait.png',
        textureSheet: 'tutorialist/tutorialist.png',
        bossBarTexture: 'tutorialist/tutorialistBar.gif',
        noDeathParticles: true,
        dontFinishBossWave: true,
        phases: 2,

        generalMoveRequirement: boss => {
            return !boss.isAnimating
        },

        onSpawn: boss => {
            boss.isAnimating = false
            player.bossAreaSize++
            updateArea()
        },

        tick: boss => {
            //Looking directions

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

            const dx = player.centerPos[0] - boss.data.centerPos[0]
            const dy = player.centerPos[1] - boss.data.centerPos[1]

            const angle = Math.atan2(dy, dx)

            const dir = Math.round(angle / (Math.PI / 4))
            boss.querySelector('.enemyTextureContainer').querySelector('img').style.translate = `-${(frames[dir] * 36) + 2 * frames[dir]}px 0px`

            //Movement
            if(!boss.isAnimating) {
                if(boss.data.phase === 1) {
                    boss.data.dirVels.push({
                        speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: angle,
                        div: 1.05
                    })
                } else {
                    boss.data.dirVels.push({
                        speed: 0.25 * player.stats.enemy.speedMult * boss.data.speedMult,
                        angle: Math.atan2(
                            100 - boss.data.centerPos[1],
                            doge('area').offsetWidth / 2 - boss.data.centerPos[0]
                        ),
                        div: 1.05
                    })
                }
            }

            //Shadow
            const shadow = document.createElement('div')
            shadow.style.setProperty('--shadowX',DeBread.randomNum(-25,25)+'px')
            shadow.style.setProperty('--shadowY',DeBread.randomNum(-25,25)+'px')
            shadow.classList.add('tutorialistShadow')
            addStyles(shadow, {
                left: boss.data.pos[0] - boss.offsetWidth / 2+'px',
                top: boss.data.pos[1] - boss.offsetWidth / 2+'px',
                width: '36px',
                height: '36px',
                backgroundSize: '36px 36px',
                opacity: '0.25',
                zIndex: '0',
            })

            doge('area').append(shadow)

            setTimeout(() => {
                shadow.remove()
            }, 1000);
        },

        onDamage: (boss, silent) => {
            if(boss.data.health > 0) {
                const beforePhase = boss.data.phase
                let currentPhase = 2 - Math.floor(2 * (boss.data.health / boss.data.maxHealth))
                boss.data.phase = currentPhase

                if(beforePhase !== currentPhase) {
                    if(currentPhase === 2) {
                        const texture = boss.querySelector('.enemyTextureContainer').querySelector('img')
                        player.stats.player.obscuredHealth++
                        updateUI()
                        // texture.src = 'graphics/enemies/sashaPrepare.png'

                        boss.data.timeouts.push(createTimeout(() => {
                            createExplosion([...boss.data.centerPos], 250, 0, 100, false, [[0,0],[0,0],[0,0],0])

                            // texture.src = 'graphics/enemies/sasha.png'
                        }, 100))
                    }
                }
            }
        },

        moves: [
            [ //Phase 1
                { //Horizontal Dash
                    duration: 25,
                    do: boss => {
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.pos[1],
                            player.centerPos[0] - boss.data.pos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 15 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle + (Math.PI * [-1,1][DeBread.randomNum(0,1)]) / 2,
                            div: 1.1
                        })
                    }
                },
                { //Dash
                    duration: 50,
                    do: boss => {
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.pos[1],
                            player.centerPos[0] - boss.data.pos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle,
                            div: 1.1
                        })
                    }
                },
                { //Fire
                    duration: 25,
                    do: boss => {
                        const projPos = [...boss.data.pos]
                        const projAngle = Math.atan2(
                            projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                            projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                        )
    
                        const projData = {
                            damage: 50,
                            size: 25,
                            speed: 7 * player.stats.enemy.speedMult * boss.data.speedMult,
                        }
    
                        createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
    
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.pos[1],
                            player.centerPos[0] - boss.data.pos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle + Math.PI,
                            div: 1.1
                        })
                    }
                },
                { //Spray
                    duration: 50,
                    do: boss => {
                        for(let i = 0; i < 5; i++) {
                            boss.data.timeouts.push(createTimeout(() => {
                                const projPos = [...boss.data.pos]
                                const projAngle = Math.atan2(
                                    projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                                    projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                                )
    
                                const projData = {
                                    damage: 10,
                                    size: 10,
                                    speed: 7 * player.stats.enemy.speedMult * boss.data.speedMult,
                                    radiationSize: 50,
                                    poisonFieldChance: 100,
                                    poisonFieldSize: 25,
                                    poisonFieldTicks: 3,
                                    poisonFieldDmgPercent: 25,
                                    poisonFieldColor: [255,255,255],
                                }
    
                                createProjectile(1, [...projPos], projAngle + DeBread.randomNum(-0.25,0.25,10), projData, [player.elem], boss.data)
                            }, i*5))
                        }
                    }
                },
                { //Servant
                    duration: 100,
                    do: boss => {
                        let randomServant = DeBread.randomNum(0,1)
    
                        const servantData = enemies.tutorialistServant
                        servantData.textureSheet = `tutorialist/tutorialistServant${randomServant}.png`
    
                        const servant = spawnEnemy([...boss.data.pos],enemies.tutorialistServant,player.wave/10,0)
                        servant.data.servantType = randomServant
                    }
                },
                { //Star shot
                    duration: 150,
                    do: boss => {
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.pos[1],
                            player.centerPos[0] - boss.data.pos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 25 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle + Math.PI,
                            div: 1.1
                        })
    
                        boss.data.timeouts.push(createTimeout(() => {
                            for(let i = 0; i < 5; i++) {
                                boss.data.timeouts.push(createTimeout(() => {
                                    const projData = {
                                        damage: 10,
                                        size: 20,
                                        speed: 7 * player.stats.enemy.speedMult * boss.data.speedMult,
                                        bounces: 1,
                                        range: 100,
                                    }
                                    for(let x = 0; x < 10; x++) {
                                        createProjectile(1,[...boss.data.pos],(Math.PI * 2 / 10) * x, projData, [player.elem], boss.data)
                                    }
                                }, 5 * i))
                            }
                        }, 25))
                    }
                },
                { //Fire homing
                    duration: 100,
                    do: boss => {
                        const projPos = [...boss.data.pos]
                        const projAngle = Math.atan2(
                            projPos[1] - DeBread.randomNum(boss.data.target.pos[1], boss.data.target.pos[1] + boss.data.target.elem.offsetHeight),
                            projPos[0] - DeBread.randomNum(boss.data.target.pos[0], boss.data.target.pos[0] + boss.data.target.elem.offsetWidth),
                        )
    
                        const projData = {
                            damage: 50,
                            size: 25,
                            speed: 3 * player.stats.enemy.speedMult * boss.data.speedMult,
                            range: 500,
                            radiationSize: 50,
                            magnetStrength: 0.25,
                        }
    
                        const proj = createProjectile(1, [...projPos], projAngle, projData, [player.elem], boss.data)
                        proj.classList.add('tutorialistHomingProj')
    
                        const playerAngle = Math.atan2(
                            player.centerPos[1] - boss.data.centerPos[1],
                            player.centerPos[0] - boss.data.centerPos[0]
                        )
    
                        boss.data.dirVels.push({
                            speed: 10 * player.stats.enemy.speedMult * boss.data.speedMult,
                            angle: playerAngle + Math.PI,
                            div: 1.1
                        })
                    },
    
                    requirement: boss => {
                        return doge('area').querySelectorAll('.tutorialistHomingProj').length === 0
                    }
                },
            ],
            [ //Phase two (2)
                { //Hush
                    duration: 125,
                    do: boss => {
                        let projectilesPos = []

                        for(let x = 0; x < Math.round(doge('area').offsetWidth / 100); x++) {
                            for(let y = 0; y < Math.round(doge('area').offsetHeight / 100); y++) {
                                const indicator = document.createElement('div')
                                indicator.classList.add('entity')
                                indicator.visibility = 1
                                indicator.pos = [x*100+50,y*100+50]
                                addStyles(indicator, {
                                    position: 'absolute',
                                    left: indicator.pos[0] + 'px',
                                    top: indicator.pos[1] + 'px',
                                    width: '15px',
                                    height: '15px',
                                    translate: '-50% -50%',
                                    borderRadius: '50%',
                                    backgroundColor: 'rgb(255,0,0,0.25)',
                                })

                                projectilesPos.push([...indicator.pos])

                                indicator.tick = () => {
                                    indicator.visibility -= 0.02

                                    indicator.style.opacity = indicator.visibility

                                    if(indicator.visibility <= 0) {
                                        indicator.remove()
                                    }
                                }

                                doge('area').append(indicator)
                            }
                        }

                        boss.data.timeouts.push(createTimeout(() => {
                            for(const pos of projectilesPos) {
                                const randomAngle = DeBread.randomNum(0,Math.PI*2,10)
                                const projectileData = {
                                    damage: 25,
                                    speed: 0.01,
                                    speedDiv: 0.95,
                                    size: 15,
                                    maxSpeed: 2,
                                    drillTicks: Infinity,
                                    damageInterval: 10,
                                    range: DeBread.randomNum(75,200),
                                }

                                createProjectile(
                                    1,
                                    pos,
                                    randomAngle,
                                    projectileData,
                                    [player.elem],
                                    boss
                                )
                            }
                        }, 50))
                    }
                },
                { //Surrounding projectiles
                    duration: 50,
                    do: boss => {
                        let projs = 6
                        let dis = 250
                        const playerPos = [...player.centerPos]
                        for(let i = 0; i < projs; i++) {
                            const angle = ((Math.PI * 2) / projs) * i
                            const pos = [
                                playerPos[0] + Math.cos(angle) * dis,
                                playerPos[1] + Math.sin(angle) * dis
                            ]

                            const playerAngle = Math.atan2(
                                pos[1] - boss.data.target.pos[1],
                                pos[0] - boss.data.target.pos[0],
                            )

                            createProjectile(
                                1,
                                pos,
                                playerAngle,
                                {
                                    speed: 1,
                                    size: 15,
                                    damage: 50,
                                    speedDiv: 0.95,
                                    maxSpeed: 5,
                                },
                                [player.elem]
                            )
                        }
                    }
                },
                { //Projectile wall
                    duration: 50,
                    do: boss => {
                        let projectilesPos = []
                        let randomOffset = DeBread.randomNum(0,-100)
                        for(let i = 0; i < Math.floor(doge('area').offsetHeight / 100); i++) {
                            const indicator = document.createElement('div')
                            indicator.classList.add('entity')
                            indicator.visibility = 1
                            indicator.pos = [0,i*100 - randomOffset]
                            addStyles(indicator, {
                                position: 'absolute',
                                left: '0px',
                                top: indicator.pos[1] + 'px',
                                width: doge('area').offsetWidth+'px',
                                height: '15px',
                                translate: '0 -50%',
                                backgroundColor: 'rgb(255,0,0,0.25)',
                            })

                            projectilesPos.push([...indicator.pos])

                            indicator.tick = () => {
                                indicator.visibility -= 0.02

                                indicator.style.opacity = indicator.visibility

                                if(indicator.visibility <= 0) {
                                    indicator.remove()
                                }
                            }

                            doge('area').append(indicator)
                        }

                        const randomDir = DeBread.randomNum(0,1)
                        const randomAngle = Math.PI * (1 - randomDir)
                        for(let i = 0; i < 5; i++) {
                            boss.data.timeouts.push(createTimeout(() => {
                                for(const pos of projectilesPos) {
                                    const projPos = [pos[0] + doge('area').offsetWidth * randomDir,pos[1]]
                                    const projectileData = {
                                        damage: 50,
                                        speed: 15,
                                        size: 15,
                                    }
    
                                    createProjectile(
                                        1,
                                        projPos,
                                        randomAngle,
                                        projectileData,
                                        [player.elem],
                                        boss
                                    )
                                }
                            }, 50 + i * 5))
                        }
                    }
                },
                { //Servant
                    duration: 50,
                    requirement: () => {
                        return elems.enemies.length < 3
                    },

                    do: boss => {
                        let randomServant = DeBread.randomNum(0,1)
    
                        const servantData = enemies.tutorialistServant
                        servantData.textureSheet = `tutorialist/tutorialistServant${randomServant}.png`
    
                        const servant = spawnEnemy([...boss.data.pos],enemies.tutorialistServant,player.wave/10,0)
                        servant.data.servantType = randomServant
                    }
                },
            ]
        ],

        onDeath: boss => {
            spawnEnemy([...boss.data.pos],enemies.tutorialistDeath, 0, 0)
        }
    },
}

const voicelines = {
    Dottr: {
        ambient: 11,
        hurt: 8,
        death: 2,
    },
    Plinkel: {
        ambient: 4,
        hurt: 4,
        death: 4,
    }
}

const enemyBase = document.createElement('div')
enemyBase.classList.add('entity')
enemyBase.classList.add('enemy')
enemyBase.innerHTML = `
    <div class="enemyHealthBarContainer">
        <div class="enemyLevel">1</div>
        <div class="enemyHealthBar">
            <div class="innerEnemyHealthBar"></div>
        </div>
    </div>
    <img id="enemyFire" style="scale: 2; translate: 0px -10px; opacity: 0; filter: blur(1px) drop-shadow(0px 0px 5px red); position: absolute; pointer-events: none;">
    <span style="position: absolute; color: white; -webkit-text-stroke: 1px black; font-weight: 900; text-align: center;"></span>
`
addStyles(enemyBase, {
    opacity: 0.25,
})

const enemyPoisonFieldBase = document.createElement('div')
addStyles(enemyPoisonFieldBase, {
    borderRadius: '50%',
    outline: '2px solid rgb(0,255,0,0.25)',
    aspectRatio: '1 / 1'
})

function spawnEnemy(pos, data, levelBase, spawnTime = 30, extraData = {}) {
    const enemy = enemyBase.cloneNode(true)
    const healthBar = enemy.querySelector('.innerEnemyHealthBar')
    let level = Math.max(levelBase + player.stats.enemy.levelIncrease, 0)
    enemy.querySelector('.enemyLevel').innerText = level

    if(data.hideLevel || extraData.hideLevel) {
        enemy.querySelector('.enemyLevel').remove()
    }

    let sizeMult = [1,1]
    if(saveData.selectedChallenges.includes('abstract')) {
        sizeMult = [DeBread.randomNum(0.5,1.5,10),DeBread.randomNum(0.5,1.5,10)]
    }

    enemy.data = {
        alive: true,
        active: false,

        maxHealth: extraData.health ?? data.health * (1 + level / 5),
        health: extraData.health ?? data.health * (1 + level / 5),
        lastHitDate: e.gameUpdates + 30,
        spawnDate: e.gameUpdates,
        immune: false,
        armor: 1,
        
        pos: [...pos],
        centerPos: [...pos],
        size: extraData.size ?? data.size,
        weight: data.weight ?? 1,

        dirVels: [],
        speed: data.speed ?? 0,
        speedMult: 1,
        level: level,
        timesSplit: extraData.timesSplit ?? 0,
        isBleeding: false,
        onFire: false,
        target: player,
        friendly: false,
        data: data,
        damageTaken: 0,
        explosionImmunity: data.explosionImmunity ?? false,
        isRadiated: false,

        elem: enemy,

        lastSfxDate: 0,
        ticks: 0,

        //Boss stuff
        currentAttack: {duration: 0},
        lastAttackDate: e.gameUpdates + 100,
        timeouts: []
    }
    if(data.phases) enemy.data.phase = 1

    const enemyData = enemy.data

    //Styles
    addStyles(enemy, {
        position: 'absolute',
        left: pos[0]+'px',
        top: pos[1]+'px',
        width: (extraData.size ?? data.size) * sizeMult[0] + 'px',
        height: (extraData.size ?? data.size) * sizeMult[1] + 'px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0px 0px 0px 0px white',
        borderRadius: '5px',
        zIndex: '6',
        backgroundColor: `rgb(${data.color})`,
        translate: '-50% -50%',
        boxShadow: 'inset 0px 0px 0px 2px transparent',
        animation: 'enemyWait 1s ease-in-out infinite forwards, enemyIn 500ms cubic-bezier(0,1,.5,1) 1 forwards',
        transition: `left linear ${e.gameUpdateInterval}ms, top linear ${e.gameUpdateInterval}ms, background-color ease-in-out 1s`
    })

    if(data.textureSheet) {
        addStyles(enemy, {
            backgroundColor: 'transparent',
            borderRadius: '0px'
        })

        const div = document.createElement('div')
        div.classList.add('enemyTextureContainer')
        addStyles(div, {
            position: 'absolute',
            width: (extraData.size ?? data.size) * sizeMult[0] + 'px',
            height: (extraData.size ?? data.size) * sizeMult[1] + 'px',
            overflow: 'hidden'
        })

        const img = document.createElement('img')
        addStyles(img, {
            height: '74px',
        })
        img.src = `graphics/enemies/${data.textureSheet}`

        div.append(img)
        enemy.append(div)
    } else if(data.texture) {
        addStyles(enemy, {
            backgroundColor: 'transparent',
            backgroundImage: `url(graphics/enemies/${data.texture})`,
            backgroundSize: `${(extraData.size ?? data.size) * sizeMult[0]}px ${(extraData.size ?? data.size) * sizeMult[1]}px`,
            borderRadius: '0px'
        })
    }

    if(!saveData.settings.enemyEasing) {
        enemy.style.transition = 'background-color ease-in-out 1s'
    }

    //Change fire texture for different enemy sizes
    if(data.size > 25) {
        enemy.querySelector('#enemyFire').src = 'graphics/fireLarge.gif'
    } else {
        enemy.querySelector('#enemyFire').src = 'graphics/fireSmall.gif'
    }

    //Bossbar
    if(data.boss || data.useBossBar) {
        enemyData.bossBar = document.createElement('div')
        enemyData.bossBar.classList.add('gameBossbar')
        enemyData.bossBar.innerHTML = `
            <span>${data.name.toUpperCase()}</span>
            <div class="gameBossbarFill" style="width: 0%; background-color: rgb(${data.color});"></div>
        `

        if(data.bossBarTexture) {
            enemyData.bossBar.querySelector('div').style.backgroundImage = `url(graphics/enemies/${data.bossBarTexture})`
            enemyData.bossBar.querySelector('div').style.backgroundSize = 'cover'
        }

        doge('gameBossbarContainer').append(enemyData.bossBar)

        if(data.phases) {
            for(let i = 1; i < data.phases; i++) {
                const phaseBar = document.createElement('div')
                addStyles(phaseBar, {
                    position: 'absolute',
                    translate: '-50% 0',
                    width: '4px',
                    height: '100%',
                    backgroundColor: 'black',
                    top: '0',
                    left: (100/(data.phases))*i+'%',
                    zIndex: '1'
                })

                enemyData.bossBar.append(phaseBar)
            }
        }
    }

    if(data.poisonField) {
        const poisonField = enemyPoisonFieldBase.cloneNode()
        addStyles(poisonField, {
            width: data.poisonField.size * 2 + 'px',
            height: data.poisonField.size * 2 + 'px',
            outline: `2px solid rgb(${data.color})`,
            backgroundColor: `rgba(${data.color}, 0.25)`
        })
        enemy.appendChild(poisonField)
    }

    enemy.onMeleed = data.onMeleed,

    enemy.tick = () => {
        if(!e.gameActive) return
        if(e.gameUpdates - enemyData.spawnDate >= spawnTime && !enemyData.active) {
            enemy.init()
        }

        if(!data.mounted && enemyData.active) {
            elems.enemies.forEach(otherEnemy => {
                const otherEnemyData = otherEnemy.data
                const angle = Math.atan2(otherEnemyData.centerPos[1] - enemyData.centerPos[1], otherEnemyData.centerPos[0] - enemyData.centerPos[0])
                if (isColliding(enemy, otherEnemy) && enemy !== otherEnemy && otherEnemyData.active) {
                    const distance = Math.sqrt(
                        Math.pow(enemyData.pos[0] - otherEnemyData.pos[0],2) + 
                        Math.pow(enemyData.pos[1] - otherEnemyData.pos[1],2)
                    )
                    
                    const overlap = (enemyData.size - distance) / 10
                    enemyData.pos[0] -= Math.cos(angle) * (enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult + overlap)
                    enemyData.pos[1] -= Math.sin(angle) * (enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult + overlap)
                    
                    if(otherEnemy.data.onFire) {
                        enemy.data.onFire = true
                    }
                }
            })
    
            if(enemyData.target && isColliding(enemy, enemyData.target.elem) && !enemyData.data.noTargetCollision) {
                const angle = Math.atan2(enemyData.target.centerPos[1] - enemyData.centerPos[1], enemyData.target.centerPos[0] - enemyData.centerPos[0])
                const distance = Math.sqrt(
                    Math.pow(enemyData.centerPos[0] - enemyData.target.centerPos[0],2) + 
                    Math.pow(enemyData.centerPos[1] - enemyData.target.centerPos[1],2)
                )
    
                const overlap = (enemyData.size - distance) / 10
                enemyData.pos[0] -= Math.cos(angle) * (enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult + overlap)
                enemyData.pos[1] -= Math.sin(angle) * (enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult + overlap)
                
                if(data.meleeDamage && e.gameUpdates - enemyData.lastHitDate >= 25) {
                    enemyData.target.damage(data.meleeDamage * (1 + level / 5))
                    enemyData.lastHitDate = e.gameUpdates

                    if(enemyData.explosive) {
                        if(enemyData.explosive.impact) {
                            enemy.data.kill()
                        }
                    }
                }

                if(data.onPlayerCollision) {
                    data.onPlayerCollision(enemy)
                }
            } else if(enemyData.target) {
                let angle = Math.atan2(enemyData.target.centerPos[1] - enemyData.centerPos[1], enemyData.target.centerPos[0] - enemyData.centerPos[0])
                if(player.scary) angle += Math.PI
                enemyData.pos[0] += Math.cos(angle) * enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult
                enemyData.pos[1] += Math.sin(angle) * enemyData.speed * player.stats.enemy.speedMult * enemyData.speedMult
            }

            for(let i = 0; i < enemyData.dirVels.length; i++) {
                const dirVel = enemyData.dirVels[i]
                enemyData.pos[0] += Math.cos(dirVel.angle) * dirVel.speed
                enemyData.pos[1] += Math.sin(dirVel.angle) * dirVel.speed
    
                dirVel.speed /= dirVel.div
                if(Math.abs(dirVel.speed) <= 0.1) {
                    enemyData.dirVels.splice(i, 1)
                }
            }
        }

        //Keep enemy in-bounds
        if(enemyData.pos[0] - (enemy.offsetWidth / 2) < 0) enemyData.pos[0] = enemy.offsetWidth / 2
        if(enemyData.pos[1] - (enemy.offsetHeight / 2) < 0) enemyData.pos[1] = enemy.offsetHeight / 2
        if(enemyData.pos[0] + (enemy.offsetWidth / 2) > doge('area').offsetWidth) enemyData.pos[0] = doge('area').offsetWidth - (enemy.offsetWidth / 2)
        if(enemyData.pos[1] + (enemy.offsetHeight / 2) > doge('area').offsetHeight) enemyData.pos[1] = doge('area').offsetHeight - (enemy.offsetHeight / 2)

        //Poison fields
        if(data.poisonField && enemyData.active) {
            const dx = enemyData.centerPos[0] - player.centerPos[0]
            const dy = enemyData.centerPos[1] - player.centerPos[1]
            const distance = Math.sqrt(Math.pow(dx,2) + Math.pow(dy,2))

            if(distance <= data.poisonField.size && e.gameUpdates % DeBread.round(data.poisonField.rate / player.stats.enemy.speedMult / enemyData.speedMult) === 0) {
                player.damage(data.poisonField.damage)
            }
        }

        //Fire projectiles
        if(
            data.projectile && 
            enemyData.active &&
            e.gameUpdates - enemyData.lastShotDate > data.projectile.cooldown / player.stats.enemy.speedMult / enemyData.speedMult
        ) {
            enemy.shoot()
        }

        //Regen
        if(extraData.regen || data.regen) {
            enemy.data.damage(-(extraData.regen ?? data.regen), true, undefined)
        }

        //Explosive stuff
        if(data.explosive && enemyData.active) {
            if(data.speed > 1) {
                createParticles(
                    [...enemyData.centerPos],
                    2,
                    10,
                    [25,50],
                    250,
                    'ease-out',
                    {backgroundColor: `rgb(255, ${DeBread.randomNum(0, 255)}, 0)`}
                )
            } 

            if(data.explosive.impact) {
                if(isColliding(enemyData.target.elem, enemy)) enemy.data.kill()
            }
        }

        //Creep
        if(enemyData.active && data.creep && e.gameUpdates % (data.creep.tickRate ?? 10) === 0) {
            createPoisonField([...enemy.data.centerPos],data.creep.size ?? enemy.data.size,data.creep.damage,data.creep.ticks,data.creep.tickRate, [player.elem], data.creep.color ?? data.color, true)
        }

        //Fire
        if(!data.fireImmunity) {
            doge('area').querySelectorAll('.fire').forEach(fire => {
                if(isColliding(enemy, fire) && enemy.data.active) {
                    if(!enemyData.onFire) {
                        enemyData.onFire = true
                    }
    
                    if(e.gameUpdates % 15 === 0) {
                        enemyData.damage(20, undefined, undefined)
                    }
                }
            })

            if(enemy.data.onFire) {
                createParticles(
                    [...enemy.data.centerPos],
                    2,
                    10,
                    [25,50],
                    250,
                    'ease-out',
                    {backgroundColor: `rgb(255, ${DeBread.randomNum(0, 255)}, 0)`}
                )
    
                enemy.data.damage(1, true, undefined)
    
                enemy.querySelector('#enemyFire').style.opacity = '0.75'
            }
        }


        addStyles(enemy, {
            left: enemyData.pos[0]+'px',
            top: enemyData.pos[1]+'px'
        })
        enemyData.centerPos = [...enemyData.pos] //This is old stuff

        if(e.gameUpdates - enemyData.lastSfxDate > 200 && DeBread.randomNum(1,100) === 1) {
            if(saveData.settings.enemyVoiceLines !== 'none') {
                enemyData.lastSfxDate = e.gameUpdates
                const volumeSpeedMult = 50 / enemyData.size
                DeBread.playSound(
                    `audio/voicelines/${saveData.settings.enemyVoiceLines}/ambient${DeBread.randomNum(0,voicelines[saveData.settings.enemyVoiceLines].ambient)}.mp3`,
                    volumeSpeedMult,
                    false
                )
            }   
        }

        if(enemyData.isBleeding && enemyData.ticks % 5 === 0) {
            createParticle(
                0,
                [DeBread.randomNum(enemyData.pos[0] - enemyData.size / 2, enemyData.pos[0] + enemyData.size / 2),DeBread.randomNum(enemyData.pos[1] - enemyData.size / 2, enemyData.pos[1] + enemyData.size / 2)],
                1,
                0.95,
                Math.PI / 2,
                5,
                1.1,
                25,
                {
                    color: 'red'
                }
            )
        }

        enemyData.ticks++

        //Boss stuff
        if(data.boss && enemyData.active) {
            let meetsMoveRequirement = true

            if(data.generalMoveRequirement) {
                meetsMoveRequirement = data.generalMoveRequirement(enemy)
            }
            
            let randomAttack
            if(data.phases) {
                randomAttack = data.moves[enemy.data.phase-1][DeBread.randomNum(0, data.moves[enemy.data.phase-1].length-1)]
            } else {
                randomAttack = data.moves[DeBread.randomNum(0, data.moves.length-1)]
            }

            if(randomAttack.requirement) {
                meetsMoveRequirement = randomAttack.requirement(enemy)
            }

            if(e.gameUpdates - enemyData.lastAttackDate > ((enemyData.currentAttack.duration ?? 0) / player.stats.enemy.speedMult) && meetsMoveRequirement) {
                randomAttack.do(enemy)
                enemyData.lastAttackDate = e.gameUpdates
                enemyData.currentAttack = randomAttack
            }
        }

        //Tick events
        if(data.tick && enemyData.active) {
            data.tick(enemy)
        }
    }

    if(data.projectile) {
        enemyData.hasProjectiles = true
        enemyData.lastShotDate = e.gameUpdates + spawnTime
        enemyData.shotCooldown = data.projectile.cooldown
        const projectileBase = document.createElement('div')
        addStyles(projectileBase, {
            position: 'absolute',
            translate: '-50% -50%',
            backgroundColor: 'rgb(255,100,100)',
            outline: '2px solid black',
            borderRadius: '50%',
            aspectRatio: '1 / 1',
            zIndex: '7',
            animation: 'projectileIn 250ms ease-out 1 forwards'
        })

        enemy.shoot = () => {
            if(player.alive && enemyData.target && enemyData.active) {
                const projPos = [...enemyData.pos]
                const projAngle = Math.atan2(
                    projPos[1] - DeBread.randomNum(enemyData.target.pos[1], enemyData.target.pos[1] + enemyData.target.elem.offsetHeight),
                    projPos[0] - DeBread.randomNum(enemyData.target.pos[0], enemyData.target.pos[0] + enemyData.target.elem.offsetWidth),
                )

                const projData = {...data.projectile}
                // projData.damage *= (1 + level / 5)
                projData.speed *= player.stats.enemy.speedMult
                projData.speed *= enemyData.speedMult

                createProjectile(1, [...projPos], projAngle, projData, [player.elem], enemy.data)
                enemyData.dirVels.push({angle: projAngle, speed: data.projectile.recoil ?? 0, div: 1.25})

                enemyData.lastShotDate = e.gameUpdates

                DeBread.playSound(`audio/enemyShoot${DeBread.randomNum(0,2)}.mp3`,DeBread.randomNum(0.95,1.05,10),false)
            }
        }
    }

    enemy.init = () => {
        enemyData.active = true
        enemy.style.animation = 'enemyInit 500ms ease-out 1 forwards'
        enemy.style.opacity = '1'

        enemy.style.boxShadow = '0px 0px 0px 10px transparent'

        healthBar.style.width = '100%'

        if(saveData.selectedChallenges.includes('hidden')) {
            enemy.style.backgroundColor = 'transparent'
        }

        if(data.boss || data.useBossBar) {
            enemyData.bossBar.querySelector('div').style.width = enemyData.health / enemyData.maxHealth * 100 + '%'
        }

        if(data.onSpawn) data.onSpawn(enemy)
    }

    enemy.data.damage = (amountBase, silent, origin = player.elem) => {
        if(enemyData.active) {
            let amount = amountBase
            if(enemyData.isBleeding) {
                amount *= 1.5
            }

            amount /= enemyData.armor

            if(enemyData.immune) {
                amount = 0
            }

            if(enemyData.health < Infinity && !data.hideHealthbar) {
                enemy.querySelector('.enemyHealthBarContainer').style.opacity = '1'
            }

            enemyData.health -= amount
            enemyData.health = Math.min(enemyData.health, enemyData.maxHealth)

            healthBar.style.width = enemyData.health / enemyData.maxHealth * 100 + '%'

            if(data.boss || data.useBossBar) {
                addStyles(enemyData.bossBar.querySelector('div'), {
                    width: enemyData.health / enemyData.maxHealth * 100 + '%',
                    animation: 'none'
                })
                requestAnimationFrame(() => {
                    enemyData.bossBar.querySelector('div').style.animation = 'bossbarPulse 250ms ease-out 1 forwards'
                })
            }

            if(!silent) {
                DeBread.playSound('audio/enemyHit.mp3', DeBread.randomNum(0.9,1.1,5), false)
                
                healthBar.style.animation = 'none'
                enemy.style.animation = 'none'
                setTimeout(() => {
                    healthBar.style.animation = 'healthBarPulse 250ms ease-out 1 forwards'
                    enemy.style.animation = 'enemyHit 250ms ease-out 1 forwards'
                }, e.gameUpdateInterval)
            }
            
            if(enemyData.health <= 0) {
                enemy.data.kill(origin)
            }

            if(origin === player.elem) {
                player.gameOverStats.damageGiven += amount
            }
            enemyData.damageTaken += amount

            if(enemyData.health === Infinity) {
                enemy.querySelector('span').innerText = formatNumber(DeBread.round(enemyData.damageTaken))
            }

            if(amount > 0) {
                player.comboStrength++

                
                if(saveData.settings.enemyVoiceLines !== 'none' && DeBread.randomNum(1,7) === 1) {
                    const volumeSpeedMult = 50 / enemyData.size
                    DeBread.playSound(
                        `audio/voicelines/${saveData.settings.enemyVoiceLines}/hurt${DeBread.randomNum(0,voicelines[saveData.settings.enemyVoiceLines].hurt)}.mp3`,
                        volumeSpeedMult,
                        false
                    )
                }
                
                if(data.onDamage) {
                    data.onDamage(enemy,silent)
                }
            }

            return amount
        }  
    }
    
    enemy.data.kill = (origin) => {
        if(enemyData.alive) {
            enemyData.alive = false
            
            if(!data.noDeathParticles) {
                for(let i = 0; i < 10; i++) {
                    createParticle(
                        0,
                        [...enemyData.centerPos],
                        DeBread.randomNum(0,10,10),
                        1.1,
                        DeBread.randomNum(0,Math.PI*2,10),
                        enemyData.size / 2,
                        1.1,
                        50,
                        {
                            color: `rgb(${data.color})`
                        }
                    )
                }
            }
            
            if(data.boss || data.useBossBar) {
                enemyData.bossBar.remove()
            }
            
            if(data.onDeath) {
                data.onDeath(enemy)
            }
            
            if(data.split && enemyData.timesSplit < data.split.times) {
                for(let i = 0; i < data.split.count; i++) {
                    if(data.split.into) {
                        spawnEnemy(
                            [
                                DeBread.randomNum(enemyData.pos[0]+1,enemyData.pos[0]-1,10),
                                DeBread.randomNum(enemyData.pos[1]+1,enemyData.pos[1]-1,10)
                            ], 
                            enemies[data.split.into], 
                            enemyData.level, 
                            0, 
                            {}
                        )
                    } else {
                        spawnEnemy(
                            [
                                DeBread.randomNum(enemyData.pos[0]+1,enemyData.pos[0]-1,10),
                                DeBread.randomNum(enemyData.pos[1]+1,enemyData.pos[1]-1,10)
                            ], 
                            data, 
                            enemyData.level, 
                            0,
                            {
                                size: Math.max(enemyData.size / 2, 10), 
                                health: enemyData.maxHealth / 3,
                                timesSplit: enemyData.timesSplit + 1,
                                hideLevel: true,
                            }
                        )
                    }
                }
            }

            if(player.stats.bullet.enemyBurst) {
                const burstAmount = player.stats.bullet.enemyBurst
                const randomRot = DeBread.randomNum(0,Math.PI*2,10)
                for(let i = 0; i < burstAmount; i++) {
                    createProjectile(
                        0,
                        [...enemy.data.centerPos],
                        ((Math.PI*2)/burstAmount)*i + randomRot,
                        player.stats.bullet,
                        elems.enemies,
                        player
                    )
                }
            }

            if(player.stats.enemy.coinChance > 0) {
                function getCoin() {
                    if(elems.pickups.length > 100) {
                        player.getMoney([1,5,10,25,100][getWeightedChance([100,50,20,5,1])])
                    } else {
                        pickups.coin(getWeightedChance([100,50,20,5,1]),[...enemyData.centerPos],5,1)
                    }
                }
    
                for(let i = 0; i < Math.floor(player.stats.enemy.coinChance / 100); i++) {
                    getCoin()
                }
                if(DeBread.randomNum(1,100) <= player.stats.enemy.coinChance - Math.floor(player.stats.enemy.coinChance / 100) * 100) {
                    getCoin()
                }
            }

            function dropFloorItem() {
                const randomItem = getRandomItem()
                createFloorItem(
                    [...enemy.data.centerPos],
                    randomItem.key,
                    randomItem.data
                )
            }

            for(let i = 0; i < Math.floor(player.stats.enemy.itemChance / 100); i++) {
                dropFloorItem()
            }

            if(DeBread.randomNum(0,100,5) <= player.stats.enemy.itemChance % 100) {
                dropFloorItem()
            }

            for(let i = 0; i < Math.floor(player.stats.enemy.candyChance / 100); i++) {
                spawnCandy([...enemy.data.centerPos])
            }

            if(DeBread.randomNum(0,100,5) <= player.stats.enemy.candyChance % 100) {
                spawnCandy([...enemy.data.centerPos])
            }

            if(player.stats.player.enableWisps) {
                let damage = Math.max(data.meleeDamage ?? 0, data.projectile?.damage ?? 0, data.explosive?.damage ?? 0)
                if(damage === 0) {damage = Math.min(data.health / 10, 10000)}
                const proj = createProjectile(
                    1,
                    [...enemy.data.centerPos],
                    DeBread.randomNum(0,Math.PI*2,5),
                    {
                        damage: damage,
                        speed: 0.01,
                        speedDiv: 0.95,
                        maxSpeed: 5,
                        magnetStrength: 1,
                        size: data.size / 2,
                        range: 250,
                        noParticles: true,
                        noTextureOverlays: true,
                        explosionSize: data.projectile?.explosionSize ?? (data.explosive ? data.explosive.size : 0),

                        tick: proj => {
                            createParticle(
                                1,
                                [...proj.pos],
                                2,
                                1.1,
                                DeBread.randomNum(0,Math.PI*2,5),
                                data.size / 4,
                                1.1,
                                50,
                                {
                                    color: `rgb(${data.color})`
                                }
                            )
                        }
                    },
                    elems.enemies,
                    player
                )

                proj.style.backgroundColor = `rgb(${data.color})`
            }

            for(func of player.events.onEnemyDeath) {
                func(enemy)
            }
            
            enemy.remove()
            
            if(data.explosive) {
                createExplosion(
                    [...enemyData.centerPos],
                    data.explosive.size,
                    data.explosive.damage,
                    25,
                    false
                )
            }
            
            if(!data.noKillBonus) {
                if(origin) {
                    origin.kills++
                    if(origin.kills >= 4) {
                        getStyle(styles.multi_kill)
                    } else if(origin.kills >= 3) {
                        getStyle(styles.triple_kill)
                    } else if(origin.kills >= 2) {
                        getStyle(styles.double_kill)
                    } else {
                        getStyle(styles.kill)
                    }
                } else {
                    getStyle(styles.kill)
                }

                if(saveData.gameSettings.gamemode !== 2) {
                    saveData.stats.list.Enemies_Killed++
                    
                    const enemiesKilled = saveData.stats.list.Enemies_Killed
                    if(enemiesKilled >= 10000) {
                        getAchievement('Paint_the_World_Red')
                    } else if(enemiesKilled >= 5000) {
                        getAchievement('Anarchist')
                    } if(enemiesKilled >= 1000) {
                        getAchievement('Serial_Killer')
                    } else if(enemiesKilled >= 100) {
                        getAchievement('Blood_Thirsty')
                    } else if(enemiesKilled >= 25) {
                        getAchievement('Murderer')
                    } else if(enemiesKilled >= 1) {
                        getAchievement('First_Blood')
                    }
                }

                player.getPower(1)
                player.gameOverStats.enemiesKilled++
            }
            if(saveData.settings.enemyVoiceLines !== 'none') {
                const volumeSpeedMult = 50 / enemyData.size
                DeBread.playSound(
                    `audio/voicelines/${saveData.settings.enemyVoiceLines}/death${DeBread.randomNum(0,voicelines[saveData.settings.enemyVoiceLines].death)}.mp3`,
                    volumeSpeedMult,
                    false
                )
            }
            
            if(doge('perfect')) {
                doge('perfect').style.animation = 'none'
                doge('perfect').querySelector('div').style.animation = 'none'
                requestAnimationFrame(() => {
                    doge('perfect').style.animation = 'perfectPulse 250ms ease-out 1 forwards'
                    doge('perfect').querySelector('div').style.animation = 'perfectOverlayPulse 250ms ease-out 1 forwards'
                })
            }

            player.lastKillDate = e.gameUpdates
        }
        
        if(doge('area').querySelectorAll('.enemy').length === 0 && saveData.gameSettings.gamemode !== 2) {
            progressWave()
        }

        //Clear enemy attached timeouts
        for(const id of enemyData.timeouts) {
            timeouts[id].finished = true
        }

        if(data.finishBossWave) {
            player.fightingBoss = false
            player.wave++   
        }

        if(data.boss) {
            if(!data.dontFinishBossWave) {
                player.fightingBoss = false
                player.wave++
            }

            DeBread.easeShake(doge('area'),20,5,0.1)

            player.moneyBonusQueue.push({
                text: 'Boss kill',
                value: 25,
            })
            
            // e.gameUpdateInterval *= 2
            // createTimeout(() => {
            //     e.gameUpdateInterval /= 2
            // }, 50)
        }
    }

    enemy.data.radiate = () => {
        enemyData.isRadiated = true

        if(enemy.querySelector('.enemyLevel')) {
            enemy.querySelector('.enemyLevel').style.animation = 'rainbowGlow 1s linear infinite forwards'
            enemy.querySelector('.enemyLevel').innerText = parseInt(enemy.querySelector('.enemyLevel').innerText) + 5 
        }
        enemyData.maxHealth *= 1.25
        enemyData.speedMult *= 1.1
        enemyData.health = enemyData.maxHealth

        for(let i = 0; i < 10; i++) {
            createParticle(
                0,
                [...enemyData.centerPos],
                DeBread.randomNum(0,10,10),
                1.1,
                DeBread.randomNum(0,Math.PI*2,10),
                25,
                1.1,
                50,
                {
                    color: `rgb(${DeBread.randomNum(0,255)},${DeBread.randomNum(0,255)},${DeBread.randomNum(0,255)})`
                }
            )
        }

        level += 5
    }

    elems.enemies.push(enemy)
    doge('area').append(enemy)

    return enemy
}

function spawnWave(wave, poor) {
    let credits = wave

    player.perfectWave = true

    if(saveData.selectedChallenges.includes('boss_rush')) {
        const boss = getRandomEnemy(minibosses)
        boss.dontFinishBossWave = true

        boss.health *= (wave / 10)
        boss.onDeath = () => {}

        spawnEnemy([doge('area').offsetWidth / 2, doge('area').offsetHeight / 2], boss, Math.floor(wave/10), 100)

        return
    }

    let tries = 0
    while(credits > 0) {
        let enemyLevel = Math.floor(wave / 10)
        if(DeBread.randomNum(wave % 10, 10) === 10) {
            enemyLevel++
        }

        let randomEnemy = DeBread.randomNum(0, Object.keys(enemies).length - 1)
        const key = Object.keys(enemies)[randomEnemy]
        if(DeBread.randomNum(1,5) === 1 && wave >= 100 && tries > 0 && credits >= 3) {
            credits -= 3
            createTimeout(() => {
                elems.enemies[DeBread.randomNum(0,elems.enemies.length-1)].data.radiate()
            }, DeBread.randomNum(20,30))
        } else {
            if(enemies[key].credits <= credits) {
                credits -= enemies[key].credits
                createTimeout(() => {
                    spawnEnemy([DeBread.randomNum(0,doge('area').offsetWidth-enemies[key].size),DeBread.randomNum(0,doge('area').offsetWidth-enemies[key].size)],enemies[key],enemyLevel, DeBread.randomNum(50, 75))
                }, DeBread.randomNum(5,20))
            }
        }
        
        tries++
    }

    player.comboStrength += 25

    if(!poor) {
        let coins = wave * player.stats.misc.waveMoneyMult
        const differentCoins = [0,0,0,0,0]
        differentCoins[4] += Math.floor(coins / 100)
        coins -= differentCoins[4] * 100
        differentCoins[3] += Math.floor(coins / 25)
        coins -= differentCoins[3] * 25
        differentCoins[2] += Math.floor(coins / 10)
        coins -= differentCoins[2] * 10
        differentCoins[1] += Math.floor(coins / 5)
        coins -= differentCoins[1] * 5
        differentCoins[0] += coins
        coins -= differentCoins[0]
        
        for(let t = 0; t < differentCoins.length; t++) {
            for(let i = 0; i < differentCoins[t]; i++) {                
                pickups.coin(
                    t,
                    [
                        doge('area').offsetWidth / 2,
                        doge('area').offsetHeight / 2,
                    ], 2, 1,
                )
            }
        }
    }

    if(player.stats.misc.horseWeapon) {
        const randomStats = [
            ['player','speed','+=0.1'],
            ['player','maxHealth','+=10'],
            ['player','maxPower','+=1'],
            ['player','grazeSize','+=0.1'],
            ['player','grazeCooldown','*=0.95'],
            ['player','parryHeal','+=1'],
            ['shop','luck','+=0.5'],
            ['shop','rerolls','+=1'],
            ['bullet','damage','+=1'],
            ['bullet','size','+=1'],
            ['bullet','shotCooldown','*=0.95'],
            ['bullet','range','+=5'],
            ['bullet','critChance','+=5'],
            ['bullet','critDamageMult','+=0.1'],
            ['bullet','drillTicks','+=1'],
            ['bullet','bounces','+=1'],
            ['melee','damage','+=2'],
            ['melee','cooldown','*=0.95'],
            ['melee','knockback','+=1'],
            ['melee','heal','+=1'],
            ['ammo','max','+=1'],
            ['ammo','reloadSpeed','*=0.95'],
            ['misc','horseIncrease','+=1'],
        ]

        for(let i = 0; i < player.stats.misc.horseIncrease; i++) {
            const randomStat = randomStats[DeBread.randomNum(0,randomStats.length-1)]
            modifyStat([randomStat[0],randomStat[1]], randomStat[2])
        }
    }

    if(saveData.gameSettings.gamemode !== 3) {
        doge('pageTitle').innerText = `Goober Shooter 2 - Wave ${player.wave}`

        if(wave > 200) {
            getAchievement('Champion')
        } else if(wave > 100) {
            getAchievement('Conqueror')
        } else if(wave > 50) {
            getAchievement('Trooper')
        } else if(wave > 10) {
            getAchievement('Survivor')
        }
    }

    player.damage(-player.stats.player.waveHeal)
}

function progressWave(portal) {
    if(!player.allowWaveProgression) return
    if(![2,3,4].includes(saveData.gameSettings.gamemode) && e.gameUpdates - player.lastWaveDate > 2) {
        if(player.wave % 5 === 0 && player.wave > 0 && !portal) {
            if(elems.enemies.length === 0 && e.gameUpdates - player.lastKillDate > 100) {
                if(player.wave % 100 === 0 && player.allowBosses) {
                    player.fightingBoss = true

                    const boss = getRandomEnemy(bosses)

                    startLargeBossSequence(
                        {
                            name: characters[saveData.selectedCharacter].name,
                            imgSrc: `graphics/characters/${saveData.selectedCharacter}PortraitLarge.png`
                        },
                        {
                            name: boss.name,
                            imgSrc: `graphics/enemies/${boss.name.toLowerCase()}PortraitLarge.png`
                        }
                    )
                    createTimeout(() => {
                        let bossLevel = Math.floor(player.wave / 10) + player.stats.enemy.levelIncrease
                        if(DeBread.randomNum(player.wave % 10, 10) === 10) {
                            bossLevel++
                        }
                        spawnEnemy([doge('area').offsetWidth / 2, doge('area').offsetHeight / 2], boss, bossLevel, 100)
                    }, 500)

                    player.health = player.stats.player.maxHealth
                    updateUI()
                } else if(player.wave % player.bossInterval === 0 && player.allowMinibosses) {
                    player.fightingBoss = true
                    const boss = getRandomEnemy(minibosses)
                    startBossSequence(
                        {
                            name: characters[saveData.selectedCharacter].name,
                            imgSrc: `graphics/characters/${saveData.selectedCharacter}PortraitLarge.png`
                        },
                        {
                            name: boss.name,
                            imgSrc: `graphics/enemies/${boss.name.toLowerCase()}PortraitLarge.png`
                        }
                    )
                    createTimeout(() => {
                        let bossLevel = Math.floor(player.wave / 10) + player.stats.enemy.levelIncrease
                        if(DeBread.randomNum(player.wave % 10, 10) === 10) {
                            bossLevel++
                        }
                        spawnEnemy([doge('area').offsetWidth / 2, doge('area').offsetHeight / 2], boss, bossLevel, 100)
                    }, 100)

                    player.health = player.stats.player.maxHealth
                    updateUI()
                } else {
                    if(!player.allowShop) {
                        player.autoWavesPaused = false
                        progressWave(true)
                    } else {
                        spawnPortal()
                    }
                }
            }
        } else {
            player.wave++
            spawnWave(player.wave)
            player.lastWaveDate = e.gameUpdates
        
            if(saveData.gameSettings.gamemode !== 1) {
                doge('gameWaveCounter').innerText = player.wave
                doge('gameWaveCounter').style.animation = 'none'
                requestAnimationFrame(() => {
                    doge('gameWaveCounter').style.animation = 'wavePulse 1s ease-out 1 forwards'
                })
            }
    
            if(player.wave % 5 === 0) {
                player.lastWaveDate = 0
            }

            for(func of player.events.onWaveIncrease) {
                func()
            }
        }

        if(player.wave >= 26 && saveData.selectedCharacter === 'ashton') {
            getAchievement('Big_Teeth')
        }

        if(player.wave >= 51 && saveData.selectedCharacter === 'lorna') {
            getAchievement('Law_Enforcement')
        }
    }
}

function startBossSequence(playerData = {}, opponentData = {}) {
    doge('bossPopupPlayerName').innerText = playerData.name ?? '???'
    doge('bossPopupPlayerImg').src = playerData.imgSrc
    if(playerData.modifier) {
        doge('bossPopupPlayerModifier').innerText = playerData.modifier
        doge('bossPopupPlayerModifier').style.display = 'unset'
    } else {
        doge('bossPopupPlayerModifier').style.display = 'none'
    }

    let evils = [
        'Evil',
        'Fucked up',
        'Twisted',
    ]

    if(opponentData.name.toLowerCase() === playerData.name.toLowerCase()) {
        opponentData.name = `${evils[DeBread.randomNum(0,evils.length-1)]} ${opponentData.name}`
    }
    doge('bossPopupOpponentName').innerText = opponentData.name ?? '???'
    doge('bossPopupOpponentImg').src = opponentData.imgSrc
    if(opponentData.modifier) {
        doge('bossPopupOpponentModifier').innerText = opponentData.modifier
        doge('bossPopupOpponentModifier').style.display = 'unset'
    } else {
        doge('bossPopupOpponentModifier').style.display = 'none'
    }

    let imgNum = 0
    doge('gameBossPopup').querySelectorAll('img').forEach(img => {
        img.style.animation = `slide${imgNum} 2s ease-out 1 forwards`
        imgNum++
    })

    doge('gameBossPopup').style.height = '150px'
    doge('gameBossPopupContainer').style.opacity = '1'
    
    createTimeout(() => {
        doge('gameBossPopup').style.height = '0px'
        doge('gameBossPopupContainer').style.opacity = '0'

        setTimeout(() => {
            doge('gameBossPopup').querySelectorAll('img').forEach(img => {
                img.style.animation = `none`
            })
        }, 250);
    }, 100)
}

function startLargeBossSequence(playerData = {}, opponentData = {}) {
    doge('gameLargeBossPopupOpponentName').innerText = opponentData.name
    doge('gameLargeBossPopupVersus').innerText = `${characters[saveData.selectedCharacter].name} vs.`
    doge('gameLargeBossPopupContainer').style.opacity = '1'
    doge('gameLargeBossPlayerImg').src = `graphics/characters/${saveData.selectedCharacter}Portrait.png`

    DeBread.shake(doge('gameLargeBossOpponentImg'), 20, 1, 1, 10000)

    createTimeout(() => {
        doge('gameLargeBossPopupContainer').style.gap = '100px'
        doge('gameLargeBossPopupContainer').querySelectorAll('.gameLargeBossPopupSection').forEach(section => {
            section.style.opacity = '1'
            section.style.letterSpacing = '10px'
        })

        createTimeout(() => {
            doge('gameLargeBossPopupContainer').querySelectorAll('.gameLargeBossPopupSection').forEach(section => {
                section.style.opacity = '0'
            })

            createTimeout(() => {
                doge('gameLargeBossPopupContainer').style.opacity = '0'

                setTimeout(() => {
                    doge('gameLargeBossPopupContainer').style.gap = '0px'
                    doge('gameLargeBossPopupContainer').querySelectorAll('.gameLargeBossPopupSection').forEach(section => {
                        section.style.letterSpacing = '0px'
                    })
                }, 1000);
            }, 100)
        }, 200)
    }, 100)
}

function getRandomEnemy(list) {
    let enemyChosen = false
    while(!enemyChosen) {
        const randomEnemy = list[Object.keys(list)[DeBread.randomNum(0,Object.keys(list).length-1)]]

        if(!randomEnemy.notNatural) {
            enemyChosen = true
            return randomEnemy
        }
    }
}