# qwen4-max · v5

v4四局2胜2负， telemetry给出三条硬证据：①power_pct四局恒100且boiler因缺iron-plate失败1次，reserve仍被记为['reserve',0]——power()/reserve()全废，本版删除；②ammo长期钉在810上限、最低也有479(H1被打穿时仍有696)，说明8条弹匣线纯浪费铁与机位，砍到2条；③真正瓶颈是炮塔数与巢产量：guns四局只有12→18，D0/H1都是在满弹情况下被peak264/118瞬杀(guns 17→11/10、assemblers 91→76)，而queued恒0、assemblers 91封顶。故把省下的机位与铁给gun-turret(5→8线)与iron-gear-wheel(4线)，防守从300s提前到180s defend(20,12)+guard(ring,22,3,16,1)，peak>40再加厚到24/14，被毁补线阈值从<70提到<84(v4阈值从未触发)。进攻节奏也改：v4每30s零敲4巢导致1155s只累计54巢且D0敌silo仍5000(N向有效性存疑)，本版改为每180s一波12巢集中重拳，并在360/540/720s用N/E/S三向试探找薄弱面，之后主力回N。steel四局恒0，仍不上steel-processing/medium-spitter，保military→伤害→射速研究链。不确定项：敌墙位置与敌研究序不可见，只能凭incoming/peak推断，对手重拳已提前到600s并在840–1100s集结上百巢，故早期防守优先级高于早期出兵。

```python
if seconds == 0:
 priority("TANGRECBIPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(16,10); guard("auto",24,4,14,1); mine(10)
 line("iron-gear-wheel",4); line("gun-turret",4)
 line("firearm-magazine",2); line("automation-science-pack",3)
if seconds == 30:
 line("small-biter-nest",8)
if seconds == 90:
 mine(10); line("small-biter-nest",8); line("gun-turret",2); labs(3)
if seconds == 180:
 mine(10); defend(20,12); guard("ring",22,3,16,1)
if seconds == 240:
 line("small-biter-nest",8); line("gun-turret",2)
if seconds == 360:
 mine(10); line("logistic-science-pack",1); attack("N",6)
if seconds == 540:
 mine(12); attack("E",8)
if seconds == 720:
 attack("S",10)
if seconds == 900:
 mine(12); attack("N",12)
if seconds == 1080:
 attack("N",12)
if seconds == 1260:
 mine(12); attack("N",12)
if seconds == 1440:
 attack("E",12)
if seconds == 1620:
 attack("N",12)
if seconds == 1800:
 mine(12); attack("S",12)
if seconds == 1980:
 attack("N",12)
if seconds == 2160:
 attack("N",12)
if seconds == 2340:
 attack("N",12)
if seconds == 2520:
 attack("N",12)
if peak > 40:
 defend(24,14); guard("ring",18,3,16,1)
if silo < 4900:
 repair("rocket-silo",1)
if assemblers < 84:
 if queued < 6:
  line("small-biter-nest",3)
if ammo < 150:
 line("firearm-magazine",2)
```
