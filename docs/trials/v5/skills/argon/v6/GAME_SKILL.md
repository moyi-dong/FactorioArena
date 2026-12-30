# gemini-4-argon · v6

v5在D局2:0大胜，但H0北局负于v1(敌井5000，仅发25远程vs50近战)。遥测暴露三大缺陷：1)720s仅因incoming=18即触发defend(28,46)拉满46塔，比v1(26塔)过度消耗铁齿与弹药，且外扩至71台组装机超出20格防区被拆至50；2)铜线B排在优先级末尾，导致电路断供、远程虫巢停工，且修井因缺电路失败2次，restore_power因缺木头失败17次挤占队列；3)1320s过早停红瓶致alcohol卡在52-61%，双侧进攻不如四向轮攻有效。本轮基于v1整合v5优势：移除无用中虫科技专攻双小虫+双军工+adrenaline/alcohol，红瓶延至1560s暂停；守卫半径维持22-23格，炮塔控在18-32座并删去restore_power；将SCB提至N前保远程虫巢与修井电路，采用NESW/SWNE四向波次破防。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    priority("RAETSCBN")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NESW", 2)
    mine(6)
    labs(4)
    reserve("electronic-circuit", 10)
    line("automation-science-pack", 3)
    line("iron-gear-wheel", 2)
    line("firearm-magazine", 2)
    focus("automation-science-pack", "iron-gear-wheel", "firearm-magazine", "small-spitter-nest", "small-biter-nest")
if seconds == 90:
    mine(10)
    line("gun-turret", 1)
    line("firearm-magazine", 2)
if seconds == 210:
    line("small-spitter-nest", 4)
    line("electronic-circuit", 2)
    attack("SWNE", 3)
if seconds == 330:
    power(2)
    line("small-spitter-nest", 3)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    focus("small-spitter-nest", "electronic-circuit", "small-biter-nest", "firearm-magazine", "gun-turret")
    attack("NESW", 4)
if seconds == 570:
    mine(14)
    power(2)
    line("electronic-circuit", 1)
    line("firearm-magazine", 2)
    line("small-spitter-nest", 2)
    line("gun-turret", 1)
    attack("SWNE", 5)
if seconds == 840:
    line("firearm-magazine", 1)
    line("gun-turret", 1)
    focus("small-spitter-nest", "firearm-magazine", "small-biter-nest", "electronic-circuit", "gun-turret")
    attack("NESW", 5)
if seconds == 1140:
    attack("SWNE", 6)
if seconds == 1560:
    pause("automation-science-pack")
    attack("NESW", 6)
if power_pct < 75:
    if queued < 40:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 12:
    if seconds > 720:
        defend(20, 32)
    else:
        defend(16, 26)
    guard("auto", 22, 2, 12, 1)
    if ammo < 220:
        priority("ATESCBNR")
    else:
        if loaded < 24:
            priority("ATSCBNER")
        else:
            priority("SCBNATER")
else:
    if peak > 15:
        defend(18, 28)
        guard("auto", 22, 3, 12, 1)
    else:
        if seconds > 720:
            defend(16, 26)
            guard("auto", 23, 3, 10, 1)
        else:
            if seconds > 300:
                defend(10, 18)
            else:
                defend(6, 14)
    if ammo < 180:
        priority("ATERSCBN")
    else:
        if seconds < 500:
            priority("SCBNRAET")
        else:
            if seconds < 1560:
                priority("SCBNRATE")
            else:
                priority("SCBNATE")
```
