# gpt-6-luna · v1

两局都在约1113–1255秒落败；铁齿轮短缺让巢穴、弹匣和科技包订单反复失败，small-biter研究到480秒仍只有87%，而960秒后敌潮升至174–337。我把齿轮提到优先位，前期先补齿轮与红包生产，减少巢穴扩产；供电两局始终100%，因此不再无效加电。持续发巢攻击是必要方向，但现有记录显示发射偏晚，改为600秒后持续尝试。

```python
defend(8,14)
guard("auto",23,5,8,1)
priority("EATNR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter","steel-processing","medium-spitter")
if seconds == 0:
    line("iron-gear-wheel",6)
    line("automation-science-pack",4)
    focus("iron-gear-wheel")
if seconds == 30:
    line("logistic-science-pack",3)
    line("firearm-magazine",4)
if seconds == 60:
    line("gun-turret",4)
    line("small-biter-nest",2)
if seconds == 90:
    line("small-biter-nest",2)
if seconds == 120:
    line("small-biter-nest",2)
if seconds == 150:
    line("small-biter-nest",2)
if seconds == 180:
    line("small-biter-nest",2)
if seconds == 210:
    line("small-biter-nest",2)
if seconds == 240:
    line("small-biter-nest",2)
if seconds == 270:
    line("small-biter-nest",2)
if seconds == 300:
    line("small-biter-nest",2)
if seconds == 330:
    line("small-biter-nest",2)
if seconds == 360:
    line("small-biter-nest",2)
if seconds == 390:
    line("small-biter-nest",2)
if seconds == 420:
    line("small-biter-nest",2)
if seconds == 450:
    line("small-biter-nest",2)
if seconds == 480:
    line("small-biter-nest",2)
if seconds > 600:
    attack("E",1)
if seconds > 900:
    attack("EN",2)
if incoming > 5:
    defend(12,20)
if loaded < 4:
    guard("ring",23,5,12,1)
if silo < 3500:
    repair("rocket-silo",1)
```
