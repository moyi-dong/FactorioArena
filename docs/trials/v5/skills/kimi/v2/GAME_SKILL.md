# kimi-k3.1-pro · v2

关键回归已定位：v1研究队列漏了gun-turret，导致14条炮塔线、412发弹药却始终guns/loaded=0，并在598–792秒被攻破；H赛133敌rush证明单纯扩巢不能守家。本版最先研究炮塔，开局补4齿轮线并focus炮塔，120/240秒按guns、loaded复检，修好前不加钢和中痰。早攻仅带来一局H胜且两局敌堡仍5000，故420秒起中等批量同向施压， loaded确认后才扩张；若120–240秒炮塔和装填恢复，再验证集中进攻能否实际削堡。

```python
if seconds == 0:
 research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","steel-processing","medium-spitter")
 priority("ATGNRSEBCIPF")
 defend(14,20)
 guard("auto",23,2,16,1)
 mine(5)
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
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 420:
 if loaded > 0:
  attack("E",4)
if seconds == 660:
 attack("E",4)
if seconds == 900:
 attack("E",6)
 line("steel-plate",3)
 line("electronic-circuit",4)
 line("small-spitter-nest",2)
if seconds == 1200:
 if loaded > 0:
  line("medium-spitter-nest",3)
  focus("medium-spitter-nest")
 attack("E",8)
if seconds == 1500:
 attack("E",8)
if seconds == 1800:
 attack("E",8)
if seconds == 2100:
 attack("E",8)
if incoming > 0:
 defend(18,24)
 guard("auto",20,1,20,1)
if silo < 4500:
 repair("rocket-silo",1)
if power_pct < 70:
 power(1)
if ammo < 60:
 priority("ATGNRSEBCIPF")
 defend(18,24)
```
