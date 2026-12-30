# qwen4-max · v3

v2四局全胜(753/818/888/875s),核心保留:研究序gun-turret→small-biter→military→伤害→射速、24条小咬巢线、单侧N重拳、silo低即修(H局1893→2373)。三处修正有证据:①ammo>150就pause导致库存被钉在152,交战时D局720s只剩6、H局600s仅29,pause/resume抖动13–16次且1次resume失败——本版删掉低阈值,改ammo>320暂停/<200恢复,弹匣线加到4条常开做缓冲;②11条炮塔线只换来12→18枪,铁与机位才是瓶颈,炮塔线降到8条(0/90/240/400),省下产能给弹匣与齿轮;③reserve被记为['reserve',0]疑无效,删除。防守提前到300s(defend16/10+ring),防对手把重拳提前到550–600s(H局600s我方5000→3239就是警号);mine改0/120/240/360/600抗矿衰;480s先出6巢单侧试探加压。assemblers 83→61疑被毁无补线,故assemblers<66时补3条巢线。steel四局恒0,继续不上medium-spitter。不确定项:敌墙位置与敌研究序不可见,仅凭incoming/peak推断,故主攻仍集中N不分裂。

```python
if seconds == 0:
 priority("TANRGECIBPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(12,8)
 guard("auto",24,4,12,1)
 mine(10)
 line("automation-science-pack",3)
 line("firearm-magazine",3)
 line("iron-gear-wheel",1)
 line("gun-turret",4)
if seconds == 30:
 line("small-biter-nest",6)
if seconds == 90:
 line("small-biter-nest",6)
 line("gun-turret",3)
 labs(3)
if seconds == 120:
 mine(10)
if seconds == 240:
 mine(10)
 line("small-biter-nest",6)
 line("gun-turret",2)
if seconds == 300:
 defend(16,10)
 guard("ring",16,3,12,1)
 line("firearm-magazine",1)
if seconds == 360:
 mine(10)
if seconds == 400:
 line("small-biter-nest",6)
if seconds == 420:
 line("logistic-science-pack",2)
if seconds == 480:
 attack("N",6)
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
if ammo > 320:
 pause("firearm-magazine")
if ammo < 200:
 resume("firearm-magazine")
if peak > 30:
 defend(18,10)
 guard("ring",14,3,12,1)
if silo < 4900:
 repair("rocket-silo",1)
if power_pct < 70:
 power(2)
if assemblers < 66:
 line("small-biter-nest",3)
if sent > 5:
 if loaded > 4:
  attack("N",4)
```
