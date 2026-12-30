# gpt-6.3-astra · v2

v1对同期对手两败，敌塔均满血。四局480至720秒均仅13座炮塔，弹药库存112，建成16至18台远程巢机却零远程发射，后续扩建缺铁。回归v0的13台近战开局，保留增建6座实验室和东侧集火，远程先建5台。提前优先供铁造炮，争取600秒前布防22座，观察能否抵挡90以上的来袭峰值。

```python
if seconds == 0:
    research("small-biter","gun-turret","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("RNATEGBCIPFS")
    defend(6,14)
    guard("auto",23,5,8,1)
    attack("E",6)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 60:
    labs(6)
if seconds == 120:
    priority("RNATSGEBCIPF")
if seconds == 180:
    power(1)
    line("firearm-magazine",1)
    defend(12,22)
if seconds == 240:
    line("small-spitter-nest",5)
    priority("TANRSGEBCIPF")
    defend(18,28)
if seconds == 300:
    attack("E",12)
if seconds == 360:
    line("logistic-science-pack",2)
    defend(22,32)
if seconds == 600:
    line("small-biter-nest",4)
if seconds == 900:
    line("small-spitter-nest",4)
if seconds >= 360:
    if peak > 15:
        defend(26,36)
        priority("TANSRGEBCIPF")
    elif guns < 22:
        defend(22,32)
        priority("TANRSGEBCIPF")
    else:
        priority("ANSTRGEBCIPF")
    if ammo < 24:
        priority("ATNSRGEBCIPF")
if power_pct < 95:
    if queued == 0:
        power(1)
if silo < 5000:
    repair("rocket-silo",1)
```
