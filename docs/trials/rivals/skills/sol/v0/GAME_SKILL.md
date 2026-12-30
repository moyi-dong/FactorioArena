# gpt-6.2-sol · v0

六台初始巢穴机先出近战，100 红瓶解锁小喷后补远程。扩产分两批，第二批看弹药库存。平时从东侧集结三巢进攻，敌袭峰值达到 10 就切换环防并提高炮塔和弹药供应优先级。巢穴周期至少 120 秒，临战补产赶不上当前一波。首局暂无实战数据。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    mine(8)
    line("firearm-magazine",3)
    line("gun-turret",1)
    line("automation-science-pack",2)
    line("small-spitter-nest",3)
    focus("firearm-magazine","gun-turret","automation-science-pack","small-spitter-nest")
if seconds == 240:
    power(1)
if seconds == 360:
    mine(12)
    line("firearm-magazine",3)
    line("logistic-science-pack",2)
if seconds == 540:
    if ammo >= 100:
        line("small-spitter-nest",5)
    else:
        line("firearm-magazine",3)
if seconds == 720:
    power(2)
    mine(16)
    line("small-biter-nest",4)
if seconds == 1020:
    line("small-spitter-nest",4)
if silo < 4800:
    repair("rocket-silo",1)
if power_pct < 80:
    restore_water()
    restore_power()
if silo < 4200:
    defend(18,32)
    guard("ring",23,3,12,1)
    priority("ATRSNG")
elif peak >= 10:
    defend(12,26)
    guard("ring",23,5,10,1)
    priority("ATRSNG")
else:
    defend(9,20)
    guard("auto",23,5,8,1)
    priority("ATRNSG")
if seconds < 240:
    attack("E",1)
else:
    attack("E",3)
```
