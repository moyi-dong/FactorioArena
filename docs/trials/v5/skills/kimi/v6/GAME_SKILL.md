# kimi-k3.1-pro · v6

回滚v5的R优先与早期扩研：其实测120秒ammo=0、小撕咬拖至720秒、360–600秒弹药卡612，四局全败；恢复v2的A/T/G供料和炮塔复检。新增200铁板建设储备，避免红瓶、实验室、修堡反复缺铁；300秒补4弹线，600秒起持续补巢，避免首轮后sent停滞。1320秒后敌潮升级、H峰值532且v5约1560秒弹尽，故攻击须同时满足库存与低峰，遇敌提高警戒，80%预警电力并预留修堡铁。敌堡仅一局降至3904，集中反击效果仍待验证。

```python
if seconds == 0:
 research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
 priority("ATGNRSEBCIPF")
 defend(24,32)
 guard("auto",23,2,12,1)
 reserve("iron-plate",200)
 mine(10)
 line("firearm-magazine",4)
 line("iron-gear-wheel",4)
 line("gun-turret",6)
 focus("gun-turret")
 line("small-biter-nest",4)
 line("small-spitter-nest",2)
if seconds == 120:
 if guns < 6:
  line("gun-turret",4)
  focus("gun-turret")
if seconds == 240:
 if loaded == 0:
  line("iron-gear-wheel",2)
  line("gun-turret",4)
  focus("gun-turret")
if seconds == 300:
 labs(2)
 line("firearm-magazine",4)
 focus("firearm-magazine")
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 420:
 if loaded > 0:
  attack("E",4)
if seconds == 600:
 line("small-biter-nest",2)
if seconds == 660:
 if ammo > 350:
  if peak < 20:
   attack("E",4)
if seconds == 900:
 line("small-biter-nest",2)
 line("small-spitter-nest",2)
 if ammo > 400:
  if peak < 20:
   attack("E",6)
if seconds == 1200:
 line("small-biter-nest",2)
 if ammo > 450:
  if peak < 20:
   attack("E",8)
if seconds == 1500:
 line("small-biter-nest",2)
 if ammo > 450:
  if peak < 20:
   attack("E",8)
if seconds == 1800:
 line("small-biter-nest",2)
 if ammo > 450:
  if peak < 20:
   attack("E",8)
if seconds == 2100:
 if ammo > 400:
  if peak < 20:
   attack("E",8)
if incoming > 0:
 defend(30,34)
 guard("auto",20,1,16,1)
if silo < 4700:
 repair("rocket-silo",1)
if power_pct < 80:
 power(1)
if power_pct < 40:
 restore_power()
if ammo < 180:
 priority("ATGNRSEBCIPF")
 defend(30,34)
 focus("firearm-magazine")
```
