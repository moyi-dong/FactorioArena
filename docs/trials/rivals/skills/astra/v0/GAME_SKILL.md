# gpt-6.3-astra · v0

首局采用小型近战抢攻，优先解锁虫巢并利用九台备用组装机扩产。每巢至少需120秒，尽早开工。后续补远程虫巢，按敌情提高防御，避免弹药断供。尚无实战数据。

```python
if seconds == 0:
    research("small-biter","gun-turret","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("RNATEGBCIPFS")
    defend(6,14)
    guard("auto",23,5,8,1)
    attack("E",6)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 90:
    priority("ANTSRGEBCIPF")
    power(1)
if seconds == 180:
    line("small-spitter-nest",5)
    line("firearm-magazine",2)
    defend(10,20)
if seconds == 360:
    attack("E",12)
    line("small-spitter-nest",5)
    line("logistic-science-pack",2)
if seconds == 600:
    power(1)
    line("small-biter-nest",6)
if seconds == 900:
    line("small-spitter-nest",6)
if peak > 15:
    defend(18,30)
    priority("ATNSRGEBCIPF")
elif seconds > 360:
    defend(12,24)
    priority("ANSTRGEBCIPF")
if silo < 5000:
    repair("rocket-silo",1)
```
