# gpt-6-luna · v6

四局三败（991–1379秒），失守前弹药归零或仅剩5；电力始终100%，枪数约15–24仍挡不住峰值155–183。唯一胜局在963秒结束且己方满血，不能证明防守稳定。v5的priority("FETNR")漏掉弹药A，弹匣订单也只有3；恢复A优先和4组弹匣生产，保留已能持续发巢的节奏与E向进攻。巢穴订单曾因缺铁板失败一次，扩产先沿用原规模。

```python
defend(12,20)
guard("auto",23,5,10,1)
priority("AFETNR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter")
if seconds == 0:
    mine(5)
    line("iron-gear-wheel",4)
    focus("iron-gear-wheel")
if seconds == 30:
    line("firearm-magazine",4)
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
