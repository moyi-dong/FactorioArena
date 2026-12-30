# gemini-4-argon · v4

v3在H局1:1平v1、D局0:2负，暴露三大核心问题：1)attack('NESW',2-6)将每批虫群分散至四面，发86巢仍致D局敌井满血5000；2)1320-1440s后红瓶科技全部研完(tech='-')，但8条红瓶线继续空耗铜铁，叠加11条小远程虫巢抢空铜板，致H0局repair缺copper-plate失败，D局1320s后铁矿枯竭、ammo归零崩盘；3)后期34座炮塔难挡293-397峰值虫潮。本轮基于v1优化并吸取v3教训：1)改为单边大波次集火attack('N',4-8)与('E',6-8)集中撕裂防线；2)砍掉v1无产出的绿瓶/钢/中虫巢，保留纯红瓶路线但在1350s调用pause('automation-science-pack')释放铁铜，并设reserve('copper-plate',40)保修井；3)削减过剩远程巢，增补电路、弹药与炮塔线，后期defend提至28/42并提高ammo保底至240。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    priority("RAETNSCB")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("N", 3)
    mine(6)
    labs(4)
    reserve("copper-plate", 40)
    line("automation-science-pack", 3)
    line("iron-gear-wheel", 2)
    line("firearm-magazine", 2)
    focus("automation-science-pack", "iron-gear-wheel", "firearm-magazine", "small-biter-nest", "small-spitter-nest")
if seconds == 90:
    mine(10)
    line("gun-turret", 1)
    line("firearm-magazine", 2)
if seconds == 210:
    line("small-spitter-nest", 4)
    line("electronic-circuit", 1)
    attack("N", 4)
if seconds == 330:
    power(2)
    line("small-spitter-nest", 2)
    line("small-biter-nest", 2)
    line("gun-turret", 2)
    focus("small-spitter-nest", "small-biter-nest", "firearm-magazine", "gun-turret", "automation-science-pack")
    attack("N", 6)
if seconds == 570:
    mine(14)
    power(2)
    line("electronic-circuit", 1)
    line("firearm-magazine", 2)
    line("small-spitter-nest", 2)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    attack("E", 7)
if seconds == 840:
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    line("firearm-magazine", 1)
    focus("firearm-magazine", "gun-turret", "small-spitter-nest", "small-biter-nest", "electronic-circuit")
    attack("N", 8)
if seconds == 1140:
    attack("E", 8)
if seconds == 1350:
    pause("automation-science-pack")
    attack("N", 8)
if power_pct < 75:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 6:
    defend(28, 42)
    guard("auto", 20, 2, 12, 1)
    if ammo < 260:
        priority("ATENSCRB")
    else:
        priority("TNSAERCB")
else:
    if peak > 15:
        defend(24, 38)
        guard("auto", 21, 3, 12, 1)
    else:
        if seconds > 840:
            defend(22, 36)
            guard("auto", 22, 3, 12, 1)
        else:
            if seconds > 540:
                defend(16, 28)
                guard("auto", 22, 3, 10, 1)
            else:
                if seconds > 300:
                    defend(10, 18)
                else:
                    defend(6, 14)
    if ammo < 220:
        priority("ATERNSCB")
    else:
        if seconds < 540:
            priority("NSRAETCB")
        else:
            if seconds < 1350:
                priority("NSATRCEB")
            else:
                priority("NSATCEBR")
```
