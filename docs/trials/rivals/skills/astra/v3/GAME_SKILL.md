# gpt-6.3-astra · v3

v2内战两胜，同期两败。600秒已有21炮，840秒仅22至23炮，来袭峰值94和110，败时仍存109至112弹，敌塔均满血。保留13台近战开局和增补6座实验室，180秒增建炮塔产线，常备目标提高至34炮，缩小防圈，达标后再扩巢。东侧集结改为24巢一批，检验集中突破效果。敌方兵种及缺铁程度尚不确定。

```python
if seconds == 0:
    research("small-biter","gun-turret","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("RNATEGBCIPFS")
    defend(8,16)
    guard("auto",17,5,8,1)
    attack("E",6)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 60:
    labs(6)
if seconds == 120:
    priority("RNATSGEBCIPF")
if seconds == 180:
    power(1)
    line("gun-turret",1)
    line("firearm-magazine",1)
    defend(20,30)
if seconds == 240:
    priority("TANRSGEBCIPF")
    line("small-spitter-nest",5)
    defend(28,38)
if seconds == 300:
    attack("E",24)
if seconds == 360:
    line("logistic-science-pack",2)
    defend(34,44)
if seconds >= 360:
    if guns < 34:
        priority("TANRSGEBCIPF")
    else:
        priority("ANSTRGEBCIPF")
    if ammo < 32:
        priority("ATNSRGEBCIPF")
    if peak > 60:
        defend(40,48)
if seconds == 720:
    if guns >= 34:
        line("small-biter-nest",4)
if seconds == 1080:
    if guns >= 34:
        line("small-spitter-nest",4)
if seconds == 1440:
    if guns >= 36:
        line("small-biter-nest",5)
if power_pct < 95:
    if queued == 0:
        power(1)
if silo < 5000:
    repair("rocket-silo",1)
```
