# qwen4-max · v0

开局先定供给优先级(弹药/炮塔/近战/红瓶),3红瓶+2弹匣线保证10实验室不停转;近战巢科技100红瓶且建造120秒,所以30秒就预排队6巢、90秒再6巢,让科技解锁与建造流水重叠。喷火虫巢180秒补上做混合兵种,中喷(70钢80电路)只在700秒后钢电路产线成型再上2台,避免抢占弹药与红瓶。防守用auto扇区+弹药储备250,incoming>0立即加炮,silo<3500修塔并转ring密布。攻击要门槛:sent>5且ammo>200才每30秒3批推进,弹药<120暂停巢线转产弹匣,防止无弹药送兵。电力<60%补电厂,矿源衰减靠480秒二次mine(8)。

```python
if seconds == 0:
 priority("ATNRSGECIBPF")
 research("gun-turret","small-biter","logistic-science-pack","small-spitter","steel-processing","medium-spitter")
 defend(4,2)
 guard("auto",23,5,8,1)
 reserve("firearm-magazine",250)
 mine(6)
 line("automation-science-pack",3)
 line("firearm-magazine",2)
 line("electronic-circuit",1)
if seconds == 30:
 line("small-biter-nest",6)
 line("steel-plate",1)
if seconds == 90:
 line("logistic-science-pack",2)
 line("small-biter-nest",6)
 labs(4)
if seconds == 180:
 line("small-spitter-nest",4)
 power(2)
if seconds == 300:
 line("small-biter-nest",6)
 line("gun-turret",4)
if seconds == 480:
 line("steel-plate",2)
 line("electronic-circuit",2)
 mine(8)
if seconds == 700:
 line("medium-spitter-nest",2)
 focus("medium-spitter-nest","small-spitter-nest")
if incoming > 0:
 defend(6,4)
if silo < 3500:
 repair("rocket-silo",1)
 guard("ring",18,3,10,1)
if power_pct < 60:
 power(2)
if ammo < 120:
 pause("small-biter-nest")
 line("firearm-magazine",2)
if ammo > 350:
 resume("small-biter-nest")
if sent > 5:
 if ammo > 200:
  attack("E",3)
```
