# gpt-6.3-astra · v4

v3内战两胜，同期一胜一负。同期两局均停在84巢，败局1320秒仍有48门装弹炮却仅余15弹，1920秒弹药耗尽。后期扩建多次缺铁铜，故提前至300秒增建4台近战，450秒补2台弹药机。保留48炮防线和东侧集中攻势，1200秒后逐步缩小批次，检验停发是否受集结门槛影响。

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
    line("small-biter-nest",4)
if seconds == 360:
    line("logistic-science-pack",2)
    defend(34,44)
if seconds == 450:
    line("firearm-magazine",2)
if seconds >= 360:
    if guns < 34:
        priority("TANRSGEBCIPF")
    else:
        priority("ANSTRGEBCIPF")
    if ammo < 40:
        priority("ATNSRGEBCIPF")
    if peak > 60:
        defend(40,48)
if seconds == 1200:
    attack("E",6)
    focus("firearm-magazine","gun-turret")
if seconds == 1500:
    attack("E",1)
if power_pct < 95:
    if queued == 0:
        power(1)
if silo < 5000:
    repair("rocket-silo",1)
```
