# kimi-k3.1-pro · v1

两局败因明确：全程guns/loaded=0、ammo仅12，720秒遭遇41敌后于755–788秒破城；约30巢已sent却900秒才首攻，敌堡仍5000。新版开局实造弹匣与炮塔，保留小咬/小痰扩产；420秒起持续攻E施压，钢和中痰推迟到守过首轮后。早攻能否换血尚无证据，后续按敌堡HP验证。

```python
if seconds == 0:
 research("small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","steel-processing","medium-spitter")
 priority("ATRNSGEBCIPF")
 defend(12,10)
 guard("auto",23,3,12,1)
 mine(5)
 line("firearm-magazine",4)
 focus("firearm-magazine")
 line("gun-turret",10)
 line("small-biter-nest",5)
 line("small-spitter-nest",4)
if seconds == 120:
 if guns < 8:
  line("gun-turret",4)
if seconds == 300:
 labs(2)
 if ammo < 30:
  line("firearm-magazine",2)
if seconds == 360:
 line("automation-science-pack",2)
 line("logistic-science-pack",2)
if seconds == 420:
 attack("E",1)
if seconds == 570:
 attack("E",2)
if seconds == 720:
 attack("E",3)
if seconds == 900:
 attack("E",4)
 line("steel-plate",3)
 line("electronic-circuit",4)
 line("small-spitter-nest",3)
 focus("small-spitter-nest")
if seconds == 1200:
 attack("E",6)
 line("medium-spitter-nest",3)
 focus("medium-spitter-nest")
if seconds == 1500:
 attack("E",8)
if seconds == 1800:
 attack("E",8)
if seconds == 2100:
 attack("E",8)
if incoming > 8:
 defend(12,16)
 guard("auto",20,2,16,1)
if silo < 4500:
 repair("rocket-silo",1)
if power_pct < 70:
 power(1)
if ammo < 30:
 priority("ATRNSGEBCIPF")
 defend(12,16)
```
