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
                mater.src = `graphics/entities/mater.gif?t=${performance.now()}`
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
            unlockable: true,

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
                        backgroundImage: 'url(graphics/entities/tennisball.png)',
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
                    backgroundImage: 'url(graphics/entities/bottle.png)',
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
                coin.innerHTML = '<img src="graphics/entities/throwableCoin.gif" width=16>'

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
                    backgroundImage: 'url(graphics/entities/bottle.png)',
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
                Dashes towards your cursor.<br>
                <em style="color: grey;">During this dash:</em><br>                
                <ul style="margin: 0;">
                    <li><cg>+10</cg> Contact damage</li>
                    <li>Immunity</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/sharpie.png)',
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
                <ul style="margin: 0;">
                    <li>Throws a CD towards your cursor.</li>
                    <li>The CD bounces off of walls, deals <cg>100%</cg> of your damage every 3 ticks and applies bleeding to colliding enemies.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/cd.png)',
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
                <ul style="margin: 0;">
                    <li>Creates a huge projectile that mimics player projectile attributes with <cg>200x</cg> damage.</li>
                    <li>Gives <b>Headache</b> for 15 seconds.</li>
                    <li>Lose <cb>75HP</cb></li>    
                </ul>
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

                player.applyStatusEffect('headache',50*15,'add')
                player.damage(75)
                player.dirVels.push({angle: angle, speed: 10, div: 1.2})
            }
        }
    },
    {
        js_bug: {
            name: 'JS Bug',
            desc: `
                Uses <cp>75</cp> POWER<br>
                50% chance to turn all enemies into Lvl 1 Guy otherwise, double all enemies.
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
                <ul style="margin: 0;">
                    <li>Throws a supermagnet, which sticks to enemies, attracting nearby enemy projectiles.</li>
                    <li>Enemy projectiles within its yellow circle can deal damage to other enemies.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/magnet.png)',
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

                player.events = playerBefore.events

                characters[saveData.selectedCharacter].applyStats?.()
                characters[saveData.selectedCharacter].weapon.apply()

                player.powerItem = playerBefore.powerItem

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
                <ul style="margin: 0;">
                    <li>Creates a giant explosion, dealing <cg>50</cg> damage and applying bleeding to enemies.</li>
                    <li>Creates a giant poison field that does <cb>100</cb> damage to the player and enemies over 500 ticks.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/lightning.png)',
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
                    backgroundImage: 'url(graphics/entities/mace.png)',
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
                <ul style="margin: 0;">
                    <li>Triggers the effect of a random, non-mythic <strong>Power Item</strong>.</li>
                    <li>Randomizes <cp>POWER</cp> cost between 0 and 100 on use.</li>
                </ul>
                `,
            charge: 50,
            unlockable: true,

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
                <ul style="margin: 0;">
                    <li>Summons a wisp on your crosshair.</li>
                    <li>Wisps fire projectiles your crosshair when the player fires a projectile, which deals <cg>50%</cg> of the players damage and mimic player projectile attributes.</li>
                    <li>Wisps explode after 500 ticks, dealing up to <cg>100</cg> damage.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/wisp.gif)',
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
                    backgroundImage: 'url(graphics/entities/teslaCoil.png)',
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
                <ul style="margin: 0;">
                    <li>Throws a pringles can towards your cursor, dealing <cg>25,000%</cg> of your damage on impact and pushes enemies away.</li>
                    <li>Spawns 2-5 <b>Pringles</b> consumables.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/pringles_can.png)',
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
                Uses <cp>30</cp> POWER<br>
                Grants <cg>1</cg> random stat up<br>
                <br>
                <em style="color: grey;">better than coke</em>
            `,
            charge: 30,
            foodItem: true,

            use: () => {
                player.statUp()
            }
        },
        zenith: {
            name: 'Zenith',
            desc: `
                Uses <cp>50</cp> POWER<br>
                <ul style="margin: 0;">
                    <li>Spawns a sword the homes towards enemies, dealing <cg>100%</cg> of your damage every 5 ticks and applies random effects.</li>
                    <li>After 750 ticks, the sword explodes, shooting several projectiles outwards.</li>
                </ul>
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
                    backgroundImage: 'url(graphics/entities/zenith.png)',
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
        sandevistan: {
            name: 'Sandevistan',
            desc: `
                <ccm>+6</ccm> CCM and gives an additional <ccm>+3</ccm> every second used.<br>
                <em style="color: grey;">When active:</em>
                <ul style="margin: 0;">
                    <li><cg>80%</cg> Time slow</li>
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
                    <li>Time slows relative to movement.</li>
                </ul>
                <br>
                <i style="color: grey;">By Redjive2</i>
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
        r_key: {
            name: 'R Key',
            desc: `
                <cp>! SINGLE USE</cp><br>
                Uses <cp>125</cp> POWER<br>
                <ul style="margin: 0;">
                    <li>Kills all enemies on screen.</li>
                    <li>Sets wave to <cg>0</cg></li>
                    <li>Sets shop reroll price to <cp>$10</cp>.</li>
                </ul>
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

            use: () => {},

            useRequirement: () => {
                return false
            }
        },
        walfling: {
            name: 'Walfling',
            desc: `
                Uses <cp>25</cp> POWER<br>
                Spawns a Walfling on the crosshair<br>
                Walflings fire projectiles that mimic player bullet attributes.<br>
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
                    backgroundImage: 'url(graphics/entities/walfling.png)',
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