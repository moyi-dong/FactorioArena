# gemini-4-argon · v3

v2仅1胜3负且H局0:2负于v1，暴露三大退化：1)0-390s保持RAETNSBC且多造4条弹药线，致480s时ammo积压412但sent=0；2)720s后incoming常驻>6触发priority('ATEBCNSR')将N/S排末尾，ammo囤积500-788而960-1440s仅发15-22巢；3)900s暂停红瓶致adrenaline/alcohol等后期虫群增益停在9-38%，且defend上限28座在1320s被138-219虫潮突破。本轮回滚至v1架构并改良：恢复150s后ammo>=150即置N/S于首；受袭时只要ammo>=220仍保持NS在A前避免进攻停摆；保留砍掉无产出的绿瓶/钢/中虫巢，不暂停红瓶以吃满后期科技；减少弹药线至总共4条，增补双小虫巢与炮塔线并将defend提至22/34。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    priority("RAETNSCB")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NESW", 2)
    mine(6)
    labs(4)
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
    attack("ENWS", 3)
if seconds == 330:
    power(2)
    line("small-spitter-nest", 3)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    focus("small-spitter-nest", "small-biter-nest", "firearm-magazine", "gun-turret", "automation-science-pack")
    attack("NESW", 4)
if seconds == 570:
    mine(14)
    power(2)
    line("electronic-circuit", 1)
    line("small-spitter-nest", 2)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    attack("EWNS", 5)
if seconds == 840:
    line("small-spitter-nest", 2)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    focus("small-spitter-nest", "small-biter-nest", "gun-turret", "firearm-magazine", "electronic-circuit")
    attack("NESW", 6)
if power_pct < 75:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 6:
    defend(22, 34)
    guard("auto", 21, 2, 12, 1)
    if ammo < 220:
        priority("ATENSCRB")
    else:
        priority("TNSAERCB")
else:
    if peak > 15:
        defend(20, 32)
        guard("auto", 22, 3, 12, 1)
    else:
        if seconds > 570:
            defend(16, 28)
            guard("auto", 23, 3, 10, 1)
        else:
            if seconds > 300:
                defend(10, 18)
            else:
                defend(6, 14)
    if ammo < 150:
        priority("ATERNSBC")
    else:
        if seconds < 540:
            priority("NSRAETCB")
        else:
            priority("NSRATCEB")
```
