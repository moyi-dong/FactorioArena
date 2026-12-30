# glm-5.4 · v6

v5两胜两负：败局塔订单大量失败于缺iron-gear-wheel/iron-plate（D-0失败37次），末段弹药见底（D-1 ammo53）；胜局靠29巢约1000-1300s破敌silo。改进：每240s固定补2台齿轮机并reserve齿轮，塔订单改为条件触发小批量（guns<40每回合4台），弹药reserve 600且ammo<700即补弹机，保留小虫巢每180s3台早攻节奏。

```python
if seconds == 0:
  defend(6,8)
  guard("auto",20,5,10,1)
  research("small-biter","gun-turret","military")
  priority("ATCG")
  reserve("firearm-magazine",200)
  reserve("iron-gear-wheel",40)
if seconds == 60:
  line("automation-science-pack",4)
  line("firearm-magazine",6)
  line("iron-gear-wheel",2)
  line("gun-turret",4)
  focus("gun-turret")
if seconds == 120:
  guard("auto",22,6,12,1)
  line("small-biter-nest",3)
  focus("small-biter-nest")
if seconds == 180:
  attack("E",1)
if seconds == 240:
  attack("E",2)
  research("military")
  line("iron-gear-wheel",2)
if seconds == 300:
  defend(9,12)
  attack("E",2)
if seconds == 360:
  attack("E",3)
  reserve("firearm-magazine",500)
if seconds == 420:
  guard("auto",25,7,14,1)
  attack("E",3)
if seconds == 480:
  attack("E",4)
  research("logistic-science-pack")
  line("small-biter-nest",3)
if seconds == 540:
  defend(12,16)
  reserve("iron-plate",60)
if seconds == 600:
  attack("E",5)
  line("firearm-magazine",1)
if seconds == 720:
  attack("E",8)
  guard("auto",28,8,16,1)
  defend(16,20)
  line("small-biter-nest",3)
if seconds == 780:
  attack("E",8)
  research("physical-projectile-damage-1")
if seconds == 900:
  attack("E",8)
  defend(20,26)
  line("iron-gear-wheel",2)
  line("firearm-magazine",1)
if seconds == 1020:
  attack("E",8)
  research("weapon-shooting-speed-1")
  line("small-biter-nest",3)
if seconds == 1140:
  attack("E",8)
  defend(26,32)
  guard("auto",32,9,18,1)
if seconds == 1320:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 1440:
  attack("E",8)
  defend(30,36)
  reserve("firearm-magazine",600)
if seconds == 1680:
  attack("E",8)
  line("small-biter-nest",3)
  line("iron-gear-wheel",2)
if seconds == 1920:
  attack("E",8)
  defend(36,42)
if seconds == 2160:
  attack("E",8)
  line("small-biter-nest",3)
  guard("auto",36,10,20,1)
if seconds == 2400:
  attack("E",8)
if guns < 40:
  line("gun-turret",4)
if ammo < 700:
  line("firearm-magazine",1)
if peak > 60:
  defend(24,30)
if peak > 150:
  defend(36,44)
if silo < 5000:
  repair("rocket-silo",1)
if incoming > 150:
  repair("rocket-silo",1)
if power_pct < 60:
  power(2)
```
