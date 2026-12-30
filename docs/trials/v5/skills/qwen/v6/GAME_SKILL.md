# qwen4-max · v6

v5两胜D(1672/2047s)但两负H(1046/1435s)，证据三条：①guns恒等于defend的normal参数(16→20→24)，6条gun-turret线只耗铁，本版彻底删炮塔线，防守全靠defend/guard参数；②ammo四局早早钉在1210上限却实建12条弹匣线(因ammo<150每30s误触发)，本版固定2条并加>700暂停/<350恢复；③失败表几乎全是need iron-plate(H1巢线缺铁41次、修silo缺铁11次，assemblers 89→30、power_pct→0)，故铁是唯一真瓶颈：mine提前到0/90/180/270/360/600并中后期续挖，巢线每turn只下4条分批投料，peak>80时暂停巢线把铁让给repair与炮塔，peak<20恢复；齿轮线保2条专供repair(H0残1941却修不动)。胜负窗口在600–900s：H局敌peak145/301/666重拳，故防守提前到180s defend(24,14)+ring，600s加到28/16，peak>15即28/16、>80即32/18。进攻比v5提前：360s首波8巢、480s10巢、600s12巢，之后每180s集中14巢打N(v5零敲导致720s前只发8巢、拖到2047s)。steel四局恒0，仍不上steel-processing/medium-spitter，保military→伤害→射速链。不确定：敌墙位置与敌研究序不可见，只能凭incoming/peak推断，故主攻仍单一N向不分裂。

```python
if seconds == 0:
 priority("NRAEGCBIPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(20,12); guard("auto",24,4,16,1); mine(12)
 line("automation-science-pack",3); line("iron-gear-wheel",2); line("firearm-magazine",2)
if seconds == 30:
 line("small-biter-nest",6)
if seconds == 90:
 mine(12); line("small-biter-nest",6); labs(3)
if seconds == 180:
 mine(12); defend(24,14); guard("ring",18,3,18,1); line("small-biter-nest",4)
if seconds == 270:
 mine(12); line("small-biter-nest",4)
if seconds == 360:
 mine(12); line("logistic-science-pack",1); attack("N",8)
if seconds == 480:
 attack("N",10)
if seconds == 600:
 mine(12); defend(28,16); guard("ring",16,3,20,1); attack("N",12)
if seconds == 780:
 attack("N",14)
if seconds == 960:
 mine(12); attack("N",14)
if seconds == 1140:
 attack("N",14)
if seconds == 1320:
 mine(12); attack("N",14)
if seconds == 1500:
 attack("N",14)
if seconds == 1680:
 mine(12); attack("N",14)
if seconds == 1860:
 attack("N",14)
if seconds == 2040:
 attack("N",14)
if seconds == 2220:
 attack("N",14)
if seconds == 2400:
 attack("N",14)
if seconds == 2580:
 attack("N",14)
if peak > 15:
 defend(28,16)
if peak > 80:
 defend(32,18); guard("ring",14,3,20,1); pause("small-biter-nest")
if peak < 20:
 resume("small-biter-nest")
if silo < 4900:
 repair("rocket-silo",1)
if ammo > 700:
 pause("firearm-magazine")
if ammo < 350:
 resume("firearm-magazine")
if assemblers < 70:
 if peak < 20:
  line("small-biter-nest",2)
```
