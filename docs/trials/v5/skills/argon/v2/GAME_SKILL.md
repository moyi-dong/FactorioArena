# gemini-4-argon · v2

v1四战全胜（D局1140s/870s，H局1810s/1119s），但遥测暴露三大隐患：1)150s后弹药满150即切priority('NSRAETC')将R排在N/S后，双小虫科技迟至480s才解锁；2)600-840s建的绿瓶/钢/中虫巢共9台机器在四局中medium-spitter发射均为0，且840s将medium-spitter-nest置顶focus挤占铁铜；3)H-0局1440s后ammo归零、小远程巢停产（总计70近战20远程），1800s修井因need copper-cable失败。本轮改进：彻底砍掉无产出的绿瓶/钢/中虫巢，省下铁铜增补弹药、电路及双小虫巢；390s前保持R在N/S前加速科技，900s双子弹科技完成后pause红瓶释放铁铜；全程priority纳入B(铜线)与C(电路)保障小远程巢与修井。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    priority("RAETNSBC")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NESW", 2)
    mine(6)
    labs(4)
    line("automation-science-pack", 3)
    line("iron-gear-wheel", 2)
    line("firearm-magazine", 2)
    focus("automation-science-pack", "iron-gear-wheel", "firearm-magazine", "small-biter-nest", "small-spitter-nest")
if seconds == 90:
    mine(10)
    line("gun-turret", 1)
    line("firearm-magazine", 2)
if seconds == 240:
    line("small-spitter-nest", 4)
    line("electronic-circuit", 1)
    attack("ENWS", 3)
if seconds == 360:
    power(2)
    line("small-spitter-nest", 3)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    focus("small-spitter-nest", "small-biter-nest", "firearm-magazine", "gun-turret", "electronic-circuit")
    attack("NESW", 4)
if seconds == 540:
    mine(14)
    power(2)
    line("firearm-magazine", 2)
    line("electronic-circuit", 1)
    line("small-spitter-nest", 2)
    line("small-biter-nest", 2)
    attack("EWNS", 5)
if seconds == 900:
    pause("automation-science-pack")
    line("firearm-magazine", 2)
    line("gun-turret", 1)
    attack("NESW", 6)
if power_pct < 75:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 6:
    defend(18, 28)
    guard("auto", 20, 2, 12, 1)
    priority("ATEBCNSR")
else:
    if peak > 15:
        defend(18, 28)
        guard("auto", 21, 3, 12, 1)
    else:
        if seconds > 540:
            defend(16, 26)
            guard("auto", 22, 3, 10, 1)
        else:
            if seconds > 300:
                defend(10, 18)
            else:
                defend(6, 14)
    if ammo < 180:
        priority("ATERBCNS")
    else:
        if seconds < 390:
            priority("RAETNSBC")
        else:
            if seconds < 900:
                priority("SNACBTRE")
            else:
                priority("ASNCBTE")
```
