# kimi-k3.1-pro · v3

保留v2开局：120秒18炮全装填、H两局速胜已验证。败局1200秒弹药归零、1560秒仅10门装填，且900秒后钢/电路/中痰多次缺铁失败；故删除中痰体系，600秒增6条弹线，低弹药再补线，高弹药才扩小咬巢。所有总攻增加loaded及ammo>300门槛，保留铁板齿轮供维修。后期仍以同向分批小巢施压；对手是否换向rush未知，依靠incoming动态警戒。

```python
if seconds == 0:
 research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
 priority("ATGNRSEBCIPF")
 defend(18,24)
 guard("auto",23,2,18,1)
 mine(8)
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
 reserve("iron-plate",20)
 reserve("iron-gear-wheel",10)
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 420:
 if loaded > 0:
  if ammo > 300:
   attack("E",4)
if seconds == 600:
 line("firearm-magazine",6)
 focus("firearm-magazine")
if seconds == 660:
 if loaded > 0:
  if ammo > 300:
   attack("E",4)
if seconds == 900:
 if ammo < 300:
  line("firearm-magazine",4)
  focus("firearm-magazine")
 else:
  line("small-biter-nest",2)
 if loaded > 0:
  if ammo > 300:
   attack("E",6)
if seconds == 1200:
 if ammo < 300:
  line("firearm-magazine",4)
  focus("firearm-magazine")
 else:
  line("small-biter-nest",2)
 if loaded > 0:
  if ammo > 300:
   attack("E",8)
if seconds == 1500:
 if loaded > 0:
  if ammo > 300:
   attack("E",8)
if seconds == 1800:
 if loaded > 0:
  if ammo > 300:
   attack("E",8)
if seconds == 2100:
 if loaded > 0:
  if ammo > 300:
   attack("E",8)
if incoming > 0:
 defend(20,28)
 guard("auto",20,1,22,1)
if silo < 4500:
 repair("rocket-silo",1)
if power_pct < 70:
 power(1)
if ammo < 120:
 priority("ATGNRSEBCIPF")
 defend(22,30)
```
