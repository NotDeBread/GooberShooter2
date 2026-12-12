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
            A boss spawns every wave instead of enemies.<br>
            <cg>5</cg> random floor items spawn at the beginning of the run.
        `,

        apply: () => {
            player.waveStartDelay = 250

            for(let i = 0; i < 5; i++) {
                const randomItem = getRandomItem()
                createFloorItem([doge('area').offsetWidth / 2, 100],randomItem.key,randomItem.data, 250)
            }
        }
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