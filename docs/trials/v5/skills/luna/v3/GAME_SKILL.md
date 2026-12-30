# gpt-6-luna · v3

四局胜负各半。两场胜局累计发出70、82个巢；败局末段来袭分别达248、347，弹药只剩4、143，说明后期补弹和防守是主要短板。把弹药提到优先位，并在900秒补弹匣；维持450秒起攻和分批巢穴订单。防守在峰值超过100时再加炮、降低守卫报警阈值，风险是扩产会与巢穴争资源，仍需新局验证。

```python
defend(18,30)
guard("auto",23,5,10,1)
priority("AETNR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter","steel-processing","medium-spitter")
if seconds == 0:
    mine(5)
    line("iron-gear-wheel",4)
    focus("iron-gear-wheel")
if seconds == 30:
    line("firearm-magazine",4)
    line("gun-turret",3)
if seconds == 90:
    line("gun-turret",3)
if seconds == 180:
    line("firearm-magazine",3)
if seconds == 300:
    line("small-biter-nest",1)
if seconds == 360:
    line("small-biter-nest",1)
if seconds == 420:
    line("small-biter-nest",1)
if seconds == 480:
    line("small-biter-nest",1)
if seconds == 900:
    line("firearm-magazine",3)
if seconds > 450:
    if seconds < 900:
        attack("E",1)
    else:
        attack("EN",2)
if incoming > 5:
    defend(18,30)
if peak > 40:
    guard("ring",23,5,12,1)
if peak > 100:
    defend(24,36)
    guard("ring",23,3,12,1)
if loaded < 8:
    guard("auto",23,3,12,1)
if silo < 4000:
    repair("rocket-silo",1)
```
