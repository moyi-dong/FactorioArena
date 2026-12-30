# qwen4-max · v1

两局复盘证据:弹药自360s起长期封顶1011,而loaded仅4–6,silo在960–1027s被打崩;失败表显示gun-turret/electronic-circuit/repair全部因缺iron-plate失败,10条弹匣线纯属浪费铁与装配机。故本版:①瓶颈判定为铁与炮塔而非弹药——0s即mine(10),150/400/600/900各补mine(10~12),reserve铁板150+齿轮40,弹匣线压到2条并在ammo>800时pause、把富余产能转gun-turret(assemblers<72才加,防挤占);②0s研究序改gun-turret→small-biter→military→伤害→射速→红瓶,弃steel-processing/medium-spitter(700s钢仅15,70钢80电路的中喷根本不可能成型),small-spitter延到300s单独排;③防守前置defend(10,6)+guard auto,peak>10即转ring密布并defend(14,8),silo<4600就修(不等3500,上局修塔已因缺料失败);④进攻方向不确定性最大:我方为south/north而v0固定打E,第二局敌silo只掉14HP,故改attack("NS",3)双向覆盖,900/1200s加5–6批总攻;推进门槛用loaded>7替代恒真的ammo>200,确保先有炮再送兵。近战巢仍是主力(上局73只削2323HP),保持30/90/240/600s各6巢流水与科技解锁重叠。

```python
if seconds == 0:
 priority("ATNRGECIBPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(10,6)
 guard("auto",24,4,10,1)
 mine(10)
 reserve("iron-plate",150)
 reserve("iron-gear-wheel",40)
 line("automation-science-pack",3)
 line("firearm-magazine",2)
 line("iron-gear-wheel",1)
 line("gun-turret",2)
if seconds == 30:
 line("small-biter-nest",6)
if seconds == 90:
 line("gun-turret",3)
 line("small-biter-nest",6)
 labs(3)
if seconds == 150:
 mine(10)
if seconds == 240:
 line("small-biter-nest",6)
 line("logistic-science-pack",2)
if seconds == 300:
 research("small-spitter")
if seconds == 400:
 mine(12)
 line("small-spitter-nest",4)
if seconds == 600:
 mine(12)
 line("small-biter-nest",6)
 defend(14,8)
if seconds == 900:
 mine(12)
 attack("NS",5)
if seconds == 1200:
 attack("NS",6)
if seconds == 1500:
 attack("NS",6)
if peak > 10:
 guard("ring",18,3,12,1)
 defend(14,8)
if silo < 4600:
 repair("rocket-silo",1)
if power_pct < 70:
 power(2)
if ammo > 800:
 pause("firearm-magazine")
 if assemblers < 72:
  line("gun-turret",1)
if ammo < 400:
 resume("firearm-magazine")
if sent > 5:
 if loaded > 7:
  attack("NS",3)
```
