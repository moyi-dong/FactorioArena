# kimi-k3.1-pro · v0

开局优先红瓶与近战巢科技，利用已有装配机迅速积累兵力；同时保留充足弹药的自动防线。侦察到来袭再加强紧急防守，避免过度造炮拖慢巢穴。中期补钢和电路转中型吐痰巢，并持续分批进攻同一方向。

```python
if seconds == 0:
 research("small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","steel-processing","medium-spitter")
 priority("RATNGEBCIPF")
 defend(10,6)
 guard("auto",23,4,10,1)
 mine(5)
 line("small-biter-nest",5)
 focus("small-biter-nest")
 line("small-spitter-nest",4)
if seconds == 300:
 labs(2)
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 480:
 line("steel-plate",3)
 line("electronic-circuit",4)
 focus("steel-plate")
if seconds == 600:
 line("medium-spitter-nest",4)
 focus("medium-spitter-nest")
if seconds == 900:
 attack("E",2)
if seconds == 1200:
 attack("E",3)
if seconds == 1500:
 attack("E",4)
if seconds == 1800:
 attack("E",6)
if seconds == 2100:
 attack("E",8)
if incoming > 8:
 defend(8,14)
 guard("auto",20,3,16,1)
if silo < 3500:
 repair("rocket-silo",1)
if power_pct < 70:
 power(1)
if ammo < 30:
 priority("ATRNGEBCIPF")
 defend(12,12)
```
