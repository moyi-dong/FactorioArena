# gpt-6.2-sol · v4

v3同代1胜1负，对旧版2胜。最近四局到960秒科研均已清空，保留开局出兵和990秒停红绿瓶。南局1920秒还有322弹、47门装填炮，约18秒后剩191弹、27门炮并失井。1080秒先加两台炮塔机，后段按炮数和装填数提高布防目标，炮线稳住再分批补喷巢。现有数据无法区分炮塔产量、布防速度和战损的影响，复测1800秒后的装填炮数。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    mine(10); line("automation-science-pack",4)
    line("gun-turret",2); line("firearm-magazine",2)
    line("iron-gear-wheel",1)
    focus("automation-science-pack","firearm-magazine","iron-gear-wheel","gun-turret","small-spitter-nest","logistic-science-pack","small-biter-nest")
    priority("ARTENSG"); attack("E",5)
if seconds == 90: labs(8)
if seconds == 180: line("gun-turret",1)
if seconds == 270: line("small-spitter-nest",5)
if seconds == 330: line("firearm-magazine",1)
if seconds == 360: priority("ARTESNG")
if seconds == 420:
    mine(14); labs(6)
    line("logistic-science-pack",3)
if seconds == 510:
    line("firearm-magazine",1); line("small-spitter-nest",5)
if seconds == 660: line("small-biter-nest",5)
if seconds == 810:
    if ammo < 150: line("firearm-magazine",3)
    else: line("small-spitter-nest",5)
if seconds == 900: line("firearm-magazine",2)
if seconds == 990:
    pause("automation-science-pack"); pause("logistic-science-pack")
    focus("firearm-magazine","iron-gear-wheel","gun-turret","small-spitter-nest","small-biter-nest")
if seconds == 1080: line("gun-turret",2)
if seconds == 1170:
    if loaded > 55:
        if ammo > 180: line("small-spitter-nest",2)
if seconds == 1320: attack("W",8)
if seconds == 1440:
    if guns < 55: line("gun-turret",1)
    elif ammo < 160: line("firearm-magazine",2)
    elif loaded > 55: line("small-spitter-nest",2)
if seconds == 1800:
    if guns < 55: line("gun-turret",2)
    elif ammo < 120: line("firearm-magazine",2)
if power_pct < 90:
    restore_water(); restore_power()
    if queued < 1: power(1)
if silo < 4900: repair("rocket-silo",1)
guard("ring",18,3,10,1)
if seconds < 360: defend(16,36)
elif seconds < 990: defend(44,64)
elif peak > 150: defend(60,64)
elif loaded < 55: defend(60,64)
else: defend(54,64)
```
