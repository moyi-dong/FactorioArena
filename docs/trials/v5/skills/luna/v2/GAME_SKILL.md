# gpt-6-luna · v2

四局样本都赢了（762–1404秒），但旧策略巢穴订单22个只建成22、另有8次缺铁板失败；H局sent到82，进攻有效。修正优先级判断：齿轮优先未解缺铁板，下一版0秒mine(5)，削减早期巢穴批量单。旧局炮位长期仅7、后期峰值达129；提高防守目标并按威胁补防。对手适应后的效果未知。

```python
defend(14,24)
guard("auto",23,5,10,1)
priority("TAENR")
research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter","steel-processing","medium-spitter")
if seconds == 0:
    mine(5)
    line("iron-gear-wheel",4)
    focus("iron-gear-wheel")
if seconds == 30:
    line("firearm-magazine",4)
    line("gun-turret",3)
if seconds == 90:
    line("gun-turret",3)
if seconds == 180:
    line("firearm-magazine",3)
if seconds == 300:
    line("small-biter-nest",1)
if seconds == 360:
    line("small-biter-nest",1)
if seconds == 420:
    line("small-biter-nest",1)
if seconds == 480:
    line("small-biter-nest",1)
if seconds > 450:
    if seconds < 900:
        attack("E",1)
    else:
        attack("EN",2)
if incoming > 5:
    defend(18,30)
if peak > 40:
    guard("ring",23,5,12,1)
if loaded < 8:
    guard("auto",23,3,12,1)
if silo < 3500:
    repair("rocket-silo",1)
```
