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