# gpt-6.2-sol · v2

上轮对同代和旧版各两战全胜，己方井均为5000血。南侧一局480秒已有61门炮装填，共享库存却仅6发，720秒前30秒的可见敌峰达368。四局建设均有缺齿轮失败，电力采样均为100%。开局用一台炮塔机的空位建齿轮线，180秒补炮塔机，330秒先补一台弹药机。360秒仍升至常备44门，库存低于120发时应急目标暂定48门。复测首波后的弹药余量与实验室、巢机的建成率。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    mine(10)
    line("automation-science-pack",4)
    line("gun-turret",2)
    line("firearm-magazine",2)
    line("iron-gear-wheel",1)
    focus("automation-science-pack","firearm-magazine","iron-gear-wheel","gun-turret","small-spitter-nest","logistic-science-pack","small-biter-nest")
    priority("ARTENSG"); attack("E",5)
if seconds == 90:
    labs(8)
if seconds == 180:
    line("gun-turret",1)
if seconds == 270:
    line("small-spitter-nest",5)
if seconds == 330:
    line("firearm-magazine",1)
if seconds == 360:
    priority("ARTESNG")
if seconds == 420:
    mine(14); labs(6)
    line("logistic-science-pack",3)
if seconds == 510:
    line("firearm-magazine",1); line("small-spitter-nest",5)
if seconds == 660:
    line("small-biter-nest",5)
if seconds == 810:
    if ammo < 150:
        line("firearm-magazine",3)
    else:
        line("small-spitter-nest",5)
if seconds == 1080:
    line("small-spitter-nest",6)
if seconds == 1320:
    attack("W",8)
if seconds == 1440:
    line("small-spitter-nest",6)
if power_pct < 90:
    restore_water(); restore_power()
    if queued < 1:
        power(1)
if silo < 4900:
    repair("rocket-silo",1)
guard("ring",18,3,10,1)
if seconds < 360:
    defend(16,36)
elif ammo < 120:
    defend(44,48)
else:
    defend(44,64)
```
