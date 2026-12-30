# kimi-k3.1-pro · v4

v4以v2炮塔复检和v3去中痰为基础，针对耗弹失控修改：H南1440秒弹药归零、1920秒仅12门装填后失守，故300秒即扩至10条弹线，取消后期扩巢和无条件总攻；进攻改为loaded>24且弹药充足才分批E向发射。incoming时defend(26,32)，维修阈值由4500升至4800。D北28巢即可破堡，说明不必靠84巢换取消耗战；对手换向能力仍未知，不假设其布防。

```python
if seconds == 0:
 research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
 priority("ATGNRSEBCIPF")
 defend(24,32)
 guard("auto",23,2,20,1)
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
 line("firearm-magazine",6)
 focus("firearm-magazine")
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 420:
 if loaded > 20:
  if ammo > 350:
   attack("E",4)
if seconds == 600:
 if ammo < 400:
  line("firearm-magazine",4)
  focus("firearm-magazine")
if seconds == 660:
 if loaded > 24:
  if ammo > 500:
   attack("E",4)
if seconds == 900:
 if loaded > 24:
  if ammo > 700:
   attack("E",6)
if seconds == 1200:
 if loaded > 24:
  if ammo > 900:
   attack("E",8)
if seconds == 1500:
 if loaded > 24:
  if ammo > 900:
   attack("E",8)
if seconds == 1800:
 if loaded > 24:
  if ammo > 900:
   attack("E",8)
if seconds == 2100:
 if loaded > 24:
  if ammo > 700:
   attack("E",8)
if seconds == 2400:
 if loaded > 20:
  if ammo > 500:
   attack("E",8)
if incoming > 0:
 defend(26,32)
 guard("auto",20,1,24,1)
if guns < 20:
 line("gun-turret",2)
 focus("gun-turret")
if silo < 4800:
 repair("rocket-silo",1)
if power_pct < 70:
 power(1)
if ammo < 180:
 priority("ATGNRSEBCIPF")
 defend(26,34)
 focus("firearm-magazine")
```
