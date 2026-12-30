# gpt-6-luna · v0

前期守住本土并保证供电；优先扩充小型巢穴持续出兵，随后转中型巢穴。钢材和电路是中型巢穴瓶颈，提前留料；观察敌情与装填量再调整防线和攻击批次。

```python
defend(8,14)
guard("auto",23,5,8,1)
priority("ATNR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter","steel-processing","medium-spitter")
if seconds == 0:
    power(3)
    reserve("firearm-magazine",80)
    line("small-biter-nest",4)
    focus("small-biter-nest")
if seconds == 30:
    line("gun-turret",6)
    line("firearm-magazine",8)
if seconds == 60:
    line("small-biter-nest",4)
    line("logistic-science-pack",4)
    focus("small-biter-nest")
if seconds == 90:
    line("small-biter-nest",4)
    line("automation-science-pack",4)
if seconds == 120:
    line("small-biter-nest",4)
if seconds == 150:
    line("small-biter-nest",4)
if seconds == 180:
    line("small-spitter-nest",3)
    focus("small-spitter-nest")
if seconds == 210:
    line("small-spitter-nest",3)
if seconds == 240:
    line("small-spitter-nest",3)
if seconds == 270:
    line("small-spitter-nest",3)
if seconds == 300:
    line("steel-plate",4)
    line("electronic-circuit",4)
if seconds == 330:
    line("medium-spitter-nest",2)
    focus("medium-spitter-nest")
if seconds == 360:
    line("medium-spitter-nest",2)
if seconds == 390:
    line("medium-spitter-nest",2)
if seconds == 420:
    line("medium-spitter-nest",2)
if seconds == 450:
    line("medium-spitter-nest",2)
if seconds == 480:
    line("medium-spitter-nest",2)
if seconds == 510:
    attack("E",1)
if seconds == 540:
    attack("N",1)
if seconds == 570:
    attack("S",1)
if seconds == 600:
    attack("W",1)
if seconds == 630:
    attack("E",2)
if seconds == 660:
    attack("N",2)
if seconds == 690:
    attack("S",2)
if seconds == 720:
    attack("W",2)
if incoming > 5:
    defend(12,20)
if loaded < 4:
    guard("ring",23,5,12,1)
if power_pct < 70:
    power(3)
if silo < 3500:
    repair("rocket-silo",1)
if seconds > 900:
    attack("EN",3)
```
