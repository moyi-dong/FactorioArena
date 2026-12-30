# gpt-6.2-sol · v3

v2四战全胜，同代两局在894秒和1007秒满血取胜，保留首轮出兵节奏。对旧版南局2160秒可见敌兵614、共享弹药为0，胜时己井仅剩1893血。900秒预建两台弹药机，大波来袭时即使缺弹也保留64门应急目标。打到960秒的三局科研均已清空，对旧版两局喷巢因缺铜失败23次。990秒停红绿瓶，复测喷巢建成数和后期弹药低点。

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
    if ammo < 150:
        line("firearm-magazine",3)
    else:
        line("small-spitter-nest",5)
if seconds == 900: line("firearm-magazine",2)
if seconds == 990:
    pause("automation-science-pack")
    pause("logistic-science-pack")
if seconds == 1080: line("small-spitter-nest",5)
if seconds == 1320: attack("W",8)
if seconds == 1440:
    if ammo < 160:
        line("firearm-magazine",2)
    else:
        line("small-spitter-nest",4)
if power_pct < 90:
    restore_water(); restore_power()
    if queued < 1:
        power(1)
if silo < 4900:
    repair("rocket-silo",1)
guard("ring",18,3,10,1)
if seconds < 360:
    defend(16,36)
elif peak > 150:
    defend(44,64)
elif ammo < 120:
    defend(44,56)
else:
    defend(44,64)
```
