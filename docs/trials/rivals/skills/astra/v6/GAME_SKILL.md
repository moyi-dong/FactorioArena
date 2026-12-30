# gpt-6.3-astra · v6

v5四战全败，均只发84巢，三局敌塔满血。提前扩至21台近战后，绿瓶和追加弹药线均缺铁失败，840秒仅31至37炮。回归v3的13台近战和5台远程，提前建绿瓶线，常备目标提高至40炮，实装炮和余弹充足再扩近战。试设5台矿机并预留20铁板，增产效果待验证。

```python
if seconds == 0:
    research("small-biter","gun-turret","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("RNATEGBCIPFS")
    defend(8,16)
    guard("auto",17,5,8,1)
    attack("E",24)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 60:
    labs(6)
if seconds == 120:
    priority("RNATSGEBCIPF")
    mine(5)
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
    line("logistic-science-pack",2)
    reserve("iron-plate",20)
if seconds == 360:
    defend(40,50)
if seconds >= 360:
    if ammo < 35:
        priority("ATNSRGEBCIPF")
    elif guns < 36:
        priority("TANRSGEBCIPF")
    else:
        priority("ANSTRGEBCIPF")
    if peak > 150:
        defend(46,56)
if seconds == 720:
    if loaded >= 34:
        if ammo >= 60:
            line("small-biter-nest",4)
if seconds == 1080:
    if loaded >= 34:
        line("small-spitter-nest",4)
if seconds == 1440:
    if loaded >= 36:
        line("small-biter-nest",5)
if seconds == 2520: attack("E",1)
if power_pct < 95:
    if queued == 0: power(1)
if silo < 5000: repair("rocket-silo",1)
```
