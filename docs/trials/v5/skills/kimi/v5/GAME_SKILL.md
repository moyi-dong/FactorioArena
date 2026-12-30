# kimi-k3.1-pro · v5

v4四局敌堡均5000，420秒攻击常因小撕咬研究到720秒仍仅81%而空转；故把红瓶提前到120秒并优先供料，420秒起持续小批进攻，不再用过弹药门槛锁死发射。v4的34门炮仍会在1320–1440秒耗光弹药，故保留炮塔复检、开局6弹线、来敌强化防守和持续修堡；取消中痰与后期钢扩产，避免重演v2资源摊薄。H曾在1560秒断电，电力预警提前至80%。敌袭方向与意图仍不可见，不假定其换向。

```python
if seconds == 0:
 research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
 priority("RATGNSEBCIPF")
 defend(24,32)
 guard("auto",23,2,16,1)
 mine(10)
 line("firearm-magazine",6)
 line("iron-gear-wheel",4)
 line("gun-turret",6)
 focus("gun-turret")
 line("small-biter-nest",4)
 line("small-spitter-nest",2)
if seconds == 120:
 line("automation-science-pack",3)
 focus("automation-science-pack")
 if guns < 6:
  line("gun-turret",4)
  focus("gun-turret")
if seconds == 180:
 labs(2)
if seconds == 240:
 if loaded == 0:
  line("iron-gear-wheel",2)
  line("gun-turret",4)
  focus("gun-turret")
if seconds == 300:
 line("firearm-magazine",2)
 line("logistic-science-pack",2)
if seconds == 420:
 attack("E",4)
if seconds == 540:
 attack("E",4)
if seconds == 600:
 focus("firearm-magazine")
 priority("ARTGNSEBCIPF")
if seconds == 660:
 attack("E",4)
if seconds == 780:
 attack("E",4)
if seconds == 900:
 attack("E",4)
if seconds == 1050:
 attack("E",4)
if seconds == 1200:
 attack("E",6)
if seconds == 1350:
 attack("E",6)
if seconds == 1500:
 attack("E",6)
if seconds == 1650:
 attack("E",6)
if seconds == 1800:
 attack("E",8)
if seconds == 1950:
 attack("E",8)
if seconds == 2100:
 attack("E",8)
if seconds == 2250:
 attack("E",8)
if seconds == 2400:
 attack("E",8)
if incoming > 0:
 defend(30,34)
 guard("auto",20,1,20,1)
if guns < 26:
 line("gun-turret",2)
 focus("gun-turret")
if silo < 4700:
 repair("rocket-silo",1)
if power_pct < 80:
 power(1)
if ammo < 100:
 priority("ARTGNSEBCIPF")
 defend(30,34)
 focus("firearm-magazine")
```
