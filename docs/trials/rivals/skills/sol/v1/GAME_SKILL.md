# gpt-6.2-sol · v1

两局在926.6和1004.1秒失守，敌井均为5000血。失守时已有26–31门炮装填，库存仍有276–495发。把环防提前到360秒，常备目标44门，应急64门。旧版每120秒约完成40点红瓶研究，小喷约640秒才解锁，弹伤1到失守仍未完成。开局同时增加红瓶机和实验室，分批扩小喷，后期换西侧集结。扩防和提研效果待验证，敌军兵种与路线未知。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    mine(10)
    line("automation-science-pack",4)
    line("gun-turret",3)
    line("firearm-magazine",2)
    focus("automation-science-pack","gun-turret","firearm-magazine","small-spitter-nest","logistic-science-pack","small-biter-nest")
if seconds == 90:
    labs(8)
if seconds == 270:
    power(1)
    line("small-spitter-nest",5)
if seconds == 420:
    mine(14)
    line("logistic-science-pack",3)
    labs(6)
if seconds == 510:
    line("firearm-magazine",2)
    line("small-spitter-nest",5)
if seconds == 660:
    line("small-biter-nest",5)
if seconds == 810:
    if ammo < 180:
        line("firearm-magazine",3)
    else:
        line("small-spitter-nest",5)
if seconds == 1080:
    line("small-spitter-nest",6)
if seconds == 1440:
    line("small-spitter-nest",6)
if power_pct < 90:
    restore_water()
    restore_power()
    if queued < 1:
        power(1)
if silo < 4900:
    repair("rocket-silo",1)
guard("ring",18,3,10,1)
if seconds < 360:
    defend(16,36)
    priority("ARTNSG")
elif peak >= 8:
    defend(52,64)
    priority("ATRSNG")
else:
    defend(44,64)
    priority("ARTSNG")
if seconds < 1320:
    attack("E",5)
else:
    attack("W",8)
```
