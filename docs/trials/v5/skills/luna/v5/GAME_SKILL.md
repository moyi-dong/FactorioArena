# gpt-6-luna · v5

四局中三局在709–884秒失守，唯一胜局打到1199秒；失守时仍有516–832弹药，且电力始终100%，说明弹药和供电不是当前瓶颈。v4到480秒仅发出1个巢穴，600秒才到10个；我把巢穴订单提前并分批延续到中后段，同时减少弹药优先级、提高基础守军。高峰触发增防，效果仍需对局验证。

```python
defend(12,20)
guard("auto",23,5,10,1)
priority("FETNR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter")
if seconds == 0:
    mine(5)
    line("iron-gear-wheel",4)
    focus("iron-gear-wheel")
if seconds == 30:
    line("firearm-magazine",3)
if seconds == 300:
    line("small-biter-nest",1)
if seconds == 330:
    line("small-biter-nest",1)
if seconds == 360:
    line("small-biter-nest",1)
if seconds == 390:
    line("small-biter-nest",1)
if seconds == 420:
    line("small-biter-nest",1)
if seconds == 450:
    line("small-biter-nest",1)
if seconds == 480:
    line("small-biter-nest",1)
if seconds == 510:
    line("small-biter-nest",1)
if seconds == 540:
    line("small-biter-nest",1)
if seconds == 570:
    line("small-biter-nest",1)
if seconds == 600:
    line("small-biter-nest",1)
if seconds == 660:
    line("small-biter-nest",1)
if seconds == 720:
    line("small-biter-nest",1)
if seconds == 780:
    line("small-biter-nest",1)
if seconds == 840:
    line("small-biter-nest",1)
if seconds > 420:
    attack("E",1)
if seconds > 900:
    attack("EN",2)
if incoming > 5:
    defend(16,24)
if peak > 40:
    guard("ring",23,5,12,1)
if peak > 100:
    defend(22,30)
    guard("ring",23,3,12,1)
if loaded < 8:
    guard("auto",23,3,12,1)
if silo < 4000:
    repair("rocket-silo",1)
```
