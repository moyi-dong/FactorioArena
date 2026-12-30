# gemini-4-argon · v5

v4在D局2:0全胜，但H0北局负于v1(敌井4964，H局1:1)。遥测暴露H0失利三大根源：1)720s起incoming常驻>6触发priority('TNSAERCB')，T置顶且C/B垫底，导致42座炮塔抢光铁齿、远程虫巢缺电路停产(H0仅产30远程vs44近战)，叠加batch=8压货致960-1080s零发兵；2)北局打N/E绕远且被v1多向波次偷袭外围组装机(71掉至50)，1560s遭329虫破防；3)adrenaline/alcohol在1320s也是高价值移速/攻速加成，但不应让R抢夺前中期产虫资源。本轮融合v1与v4优势：1)遇袭且loaded>=32、ammo>=240时改用NSATCEBR，保电路与虫巢产出拒绝空转造塔；2)优化集火方向为NW与SE双侧配合适中波次(batch=5-6)，兼顾南北出生点破防效率并防卡波；3)控制外扩规模，1320s停红瓶转产弹药与46座炮塔稳守后期。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    priority("RAETNSCB")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NW", 3)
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
    line("electronic-circuit", 2)
    attack("NW", 4)
if seconds == 330:
    power(2)
    line("small-spitter-nest", 3)
    line("small-biter-nest", 2)
    line("gun-turret", 2)
    focus("small-spitter-nest", "small-biter-nest", "electronic-circuit", "firearm-magazine", "gun-turret")
    attack("SE", 5)
if seconds == 570:
    mine(14)
    power(2)
    line("electronic-circuit", 1)
    line("firearm-magazine", 2)
    line("small-spitter-nest", 2)
    line("small-biter-nest", 1)
    line("gun-turret", 1)
    attack("NW", 6)
if seconds == 840:
    line("gun-turret", 1)
    line("firearm-magazine", 1)
    focus("small-spitter-nest", "small-biter-nest", "firearm-magazine", "gun-turret", "electronic-circuit")
    attack("SE", 6)
if seconds == 1080:
    attack("NW", 6)
if seconds == 1320:
    pause("automation-science-pack")
    attack("SE", 7)
if power_pct < 75:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 6:
    defend(28, 46)
    guard("auto", 20, 2, 12, 1)
    if ammo < 250:
        priority("ATENSCRB")
    else:
        if loaded < 32:
            priority("ATNSCEBR")
        else:
            priority("NSATCEBR")
else:
    if peak > 15:
        defend(24, 40)
        guard("auto", 21, 3, 12, 1)
    else:
        if seconds > 840:
            defend(22, 36)
            guard("auto", 21, 3, 12, 1)
        else:
            if seconds > 540:
                defend(16, 28)
                guard("auto", 22, 3, 10, 1)
            else:
                if seconds > 300:
                    defend(10, 18)
                else:
                    defend(6, 14)
    if ammo < 200:
        priority("ATERNSCB")
    else:
        if seconds < 500:
            priority("NSRAETCB")
        else:
            if seconds < 1320:
                priority("NSCEATRB")
            else:
                priority("NSCEATBR")
```
