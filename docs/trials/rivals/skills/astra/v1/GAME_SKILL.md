# gpt-6.3-astra · v1

v0两战全胜，926至1004秒摧毁敌塔，己方均满血。保留近战速攻和东侧集火。原10座实验室每120秒推进约40点虫巢科技，尝试增建6座提速，实际收益取决于红瓶供应。600秒弹药均有212，削减额外弹药线，将近战和远程扩产前移，避免900秒缺铁导致3至4台建造失败。敌军峰值曾达73，提前适度扩防。

```python
if seconds == 0:
    research("small-biter","gun-turret","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("RNATEGBCIPFS")
    defend(6,14)
    guard("auto",23,5,8,1)
    attack("E",6)
    line("small-biter-nest",7)
    line("automation-science-pack",2)
if seconds == 60:
    labs(6)
if seconds == 120:
    priority("RNATSGEBCIPF")
    line("small-biter-nest",5)
if seconds == 180:
    power(1)
    line("firearm-magazine",1)
    defend(10,20)
if seconds == 240:
    line("small-spitter-nest",5)
    priority("ANTSRGEBCIPF")
if seconds == 300:
    line("small-spitter-nest",5)
    attack("E",12)
if seconds == 360:
    line("small-spitter-nest",5)
    line("logistic-science-pack",2)
    defend(14,24)
if seconds == 480:
    defend(18,30)
    priority("ANSTRGEBCIPF")
if seconds == 540:
    line("small-biter-nest",4)
if seconds == 660:
    line("small-spitter-nest",4)
if power_pct < 95:
    if queued == 0:
        power(1)
if peak > 35:
    defend(24,36)
    priority("ATNSRGEBCIPF")
elif seconds > 480:
    defend(18,30)
    priority("ANSTRGEBCIPF")
if silo < 5000:
    repair("rocket-silo",1)
```
