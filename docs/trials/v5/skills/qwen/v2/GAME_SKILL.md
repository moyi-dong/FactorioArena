# qwen4-max · v2

证据:三局steel恒0、ammo峰值仅209–212(非1011),故ammo>800的增产分支永假,guns长期10–14;loaded==guns说明弹药不缺,真瓶颈是铁板与炮塔数量。D两局在720–909s被peak93–114打崩(silo曾120s内5000→2587),而H两局647/707s先崩对手——胜负拼700s那波的时序。本版改动:①删除300s的small-spitter研究与4条喷吐线(耗铁零发射,还把military/伤害/射速挤到600s后),研究序恢复gun-turret→small-biter→military→伤害→射速→红瓶;②炮塔线0/90/240/400各加3–4条,reserve铁板200,ammo>150即pause弹匣线把铁与装配机让给炮塔,<100再resume;③防守提前到400s(defend16/10+ring密布),peak>20再加码,silo<4800就修(4600太晚且上局修塔缺料失败);④进攻集中单侧N(NS分兵致敌silo仅掉14/0HP),门槛放宽到loaded>4避免700s后卡死,600/900s各8巢重拳,1200/1500s才改E/W试探(不确定敌墙位置,仅见incoming数量);⑤巢线保持24条流水,mine在0/150/300/600补铁。

```python
if seconds == 0:
 priority("TANRGECIBPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(12,8)
 guard("auto",24,4,12,1)
 mine(10)
 reserve("iron-plate",200)
 reserve("iron-gear-wheel",40)
 line("automation-science-pack",3)
 line("firearm-magazine",2)
 line("iron-gear-wheel",1)
 line("gun-turret",4)
if seconds == 30:
 line("small-biter-nest",6)
if seconds == 90:
 line("small-biter-nest",6)
 line("gun-turret",4)
 labs(3)
if seconds == 150:
 mine(12)
if seconds == 240:
 line("gun-turret",3)
 line("small-biter-nest",6)
if seconds == 300:
 mine(12)
 line("logistic-science-pack",2)
if seconds == 400:
 line("gun-turret",3)
 defend(16,10)
 guard("ring",16,3,14,1)
if seconds == 480:
 line("small-biter-nest",6)
if seconds == 600:
 mine(12)
 attack("N",8)
if seconds == 900:
 mine(12)
 attack("N",8)
if seconds == 1200:
 attack("E",6)
if seconds == 1500:
 attack("W",6)
if ammo > 150:
 pause("firearm-magazine")
if ammo < 100:
 resume("firearm-magazine")
if peak > 20:
 defend(18,10)
 guard("ring",14,3,16,1)
if silo < 4800:
 repair("rocket-silo",1)
if power_pct < 70:
 power(2)
if sent > 5:
 if loaded > 4:
  attack("N",4)
```
