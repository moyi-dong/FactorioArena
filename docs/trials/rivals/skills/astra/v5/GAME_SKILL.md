# gpt-6.3-astra · v5

v4同期两败，内战一胜一负。同期两局近战产出145、151巢，远程仅14、10巢。内战败局峰值398，尚余110弹却仅剩19炮。沿用v3东侧24巢集攻，改为21台近战并补齿轮，提前研究弹药升级，540秒主动扩至48炮、应急60炮。远程低产原因仍待验证。

```python
if seconds == 0:
    research("small-biter","gun-turret","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter")
    priority("RNATEGBCIPFS")
    defend(8,16)
    guard("auto",17,5,8,1)
    attack("E",24)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 60:
    labs(6)
if seconds == 180:
    power(1)
    line("gun-turret",1)
    line("firearm-magazine",1)
    defend(20,30)
if seconds == 240:
    priority("TANRGEBCIPFS")
    line("small-biter-nest",4)
    line("iron-gear-wheel",1)
    defend(28,38)
if seconds == 300:
    line("small-biter-nest",4)
if seconds == 360:
    line("logistic-science-pack",2)
    defend(34,44)
if seconds == 450:
    line("firearm-magazine",2)
if seconds == 540:
    defend(48,60)
if seconds >= 540:
    if guns < 45:
        priority("TANRGEBCIPFS")
    else:
        priority("ANTRGEBCIPFS")
    if ammo < 45:
        priority("ATNRGEBCIPFS")
        focus("firearm-magazine","gun-turret")
    elif guns >= 45:
        focus("small-biter-nest","firearm-magazine")
    if peak > 150:
        defend(56,60)
if seconds == 2460:
    attack("E",6)
if seconds == 2640:
    attack("E",1)
if power_pct < 95:
    if queued == 0:
        power(1)
if silo < 5000:
    repair("rocket-silo",1)
```
