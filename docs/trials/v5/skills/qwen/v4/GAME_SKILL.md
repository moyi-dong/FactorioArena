# qwen4-max · v4

v3四局全胜(1192/1017/1182/889s)但瓶颈已确认是齿轮与电力，不是巢数：iron-gear-wheel只1条线，直接导致4次巢线、2次炮塔线、6次repair、H0全部6次power()失败；H0在960s电力归0、弹药312→52、silo一度581，H1在840s被peak151打到1097。故本版：①齿轮1→4线并前置priority，弹匣3→4线常开，彻底删掉pause/resume(空转22次且1次失败，ammo长期钉312说明是铁供给上限而非过量)；②炮塔8→5线、巢线24→21，把机位与铁让给齿轮/弹匣，21线仍出~80巢足够(v3 86巢胜、70巢也胜)；③t=180/600趁铁充足预建power(1)，并把补电阈值提到power_pct<85，避免重演960s断电连锁；④reserve齿轮20+铁板30专供repair与补电(v3记为['reserve',0]存疑，若无效损失也仅一次调用)；⑤mine提前到0/90/180/360抗矿衰；⑥补巢改为assemblers<70且queued<8，避免抢料刷失败。steel四局恒0，继续不上medium-spitter与steel-processing以保射速研究进度。主攻仍集中N不分裂：敌墙位置与敌研究序不可见，仅能凭incoming/peak推断，故保留480s试探6巢、600/900s各8巢重拳，并在peak>30时加厚ring防守应对对手把重拳提前到700–850s。

```python
if seconds == 0:
 priority("TANERGCIBPF")
 research("gun-turret","small-biter","military","physical-projectile-damage-1","weapon-shooting-speed-1","logistic-science-pack")
 defend(12,8); guard("auto",24,4,12,1); mine(10)
 line("iron-gear-wheel",4); line("firearm-magazine",4)
 line("automation-science-pack",3); line("gun-turret",3)
 reserve("iron-gear-wheel",20); reserve("iron-plate",30)
if seconds == 30:
 line("small-biter-nest",6)
if seconds == 90:
 mine(10); line("small-biter-nest",6); labs(3)
if seconds == 180:
 mine(10); line("gun-turret",2); power(1)
if seconds == 240:
 line("small-biter-nest",5)
if seconds == 300:
 defend(16,10); guard("ring",16,3,12,1)
if seconds == 360:
 mine(10); line("small-biter-nest",4)
if seconds == 420:
 line("logistic-science-pack",1)
if seconds == 480:
 attack("N",6)
if seconds == 600:
 mine(12); attack("N",8); power(1)
if seconds == 900:
 mine(12); attack("N",8)
if seconds == 1200:
 attack("E",6)
if seconds == 1500:
 attack("W",6)
if peak > 30:
 defend(18,10); guard("ring",14,3,12,1)
if silo < 4900:
 repair("rocket-silo",1)
if power_pct < 85:
 power(1)
if ammo < 120:
 line("firearm-magazine",1)
if assemblers < 70:
 if queued < 8:
  line("small-biter-nest",3)
if sent > 5:
 if loaded > 4:
  attack("N",4)
```
