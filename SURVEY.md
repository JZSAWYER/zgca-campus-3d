# 校园空间校对记录

这份记录把照片中能辨认的关系和建模时补出的部分分开。网页、全景和 Blender 工程共享相机位置，尺寸以模型米计。相机坐标用于复看场景，不能换算成现场导航点。

## 怎么看两处下沉广场

| 站位 | 从这个角度核对 | 还缺什么 |
| --- | --- | --- |
| [C5 双层阶梯](https://liwenyu2002.github.io/zgca-campus-3d/#courtsteps) | 由下向上，先经过 AI 港湾旁的楼梯抵达地面，再由宽梯和右手边的双扶梯上连廊。全惠店招在大阶梯左侧转角。 | 平台宽度、精确标高、梯段进深 |
| [扶梯顶回看](https://liwenyu2002.github.io/zgca-campus-3d/#ride) | 近处能看见梯口，远处是跨庭桥。桥下有 Tims 和通道，另一端是学院警务室和 AI 港湾。 | 桥柱间距、绿化边界、远端楼号的完整对应 |
| [C5 俯视](https://liwenyu2002.github.io/zgca-campus-3d/#courtplan) | 地面有几处开口。切换到 B1 后能从桥下连续走过，斜桥旁还有小天井。 | 曲线半径、地下店铺的后墙、局部连通方式 |
| [公寓阶梯花园](https://liwenyu2002.github.io/zgca-campus-3d/#terrace) | 向上看两侧梯道夹着错层花池和木座台。转身能看见沿铺面的下层通路。 | 店铺顺序与实际进深、树池位置、玻璃扶栏的准确分段 |

校方已发布的照片和现场参考图能辨认出这些相邻关系。模型中 C5 下沉层用 −5.24 m，公寓下沉层用 −4.65 m，D5 会场用 −4.78 m，商场庭院用 −5.28 m。四个高度各自依照照片和楼梯级数估算。可在 [C5 平面](src/courtPlan.js)、[公寓平面](src/lowerNorth.js)、[D5 平面](src/dPlan.js) 和 [商场平面](src/joyPlan.js) 中分别修订。

## 茶舍、电梯和连廊

[《茶香四溢》现场组图](https://mbd.baidu.com/newspage/data/dtlandingsuper?nid=dt_3568493485799204344)第 6 张同框关系最明确。面向茶舍，玻璃电梯在右前方，中间留有通道。桥板覆盖店面，电梯向上穿过栏杆围合的天井。第 1、5、7 张补足阶梯下的侧墙、转角玻璃和扶梯方位。第 2、3 张提供茶台、挂轴、盆景和叠石的外观线索。

可以依次打开 [店门](https://liwenyu2002.github.io/zgca-campus-3d/#tea)、[店内](https://liwenyu2002.github.io/zgca-campus-3d/#tearoom)、[回望电梯](https://liwenyu2002.github.io/zgca-campus-3d/#liftfront)、[天井仰视](https://liwenyu2002.github.io/zgca-campus-3d/#lift) 和 [连廊俯视](https://liwenyu2002.github.io/zgca-campus-3d/#teaplan)。桥板、店门、电梯与阶梯共用 [桥面与天井坐标](src/teaDeck.js)。店后边界、井道和门之间的净宽、店内陈设的数量仍是估计。

## 楼号和室内

| 地点 | 建模依据 | 推算或暂放的内容 |
| --- | --- | --- |
| [C9-1 门厅](https://liwenyu2002.github.io/zgca-campus-3d/#c9) | [学院网站的现场照片](https://www.bza.edu.cn/adminapi/public/uploads/2026-02-04/20260204153951_微信图片_20260123171653_1329_54.jpg)可辨认旗杆一侧的门牌。另一侧为 C5-1。 | 门扇和雨篷尺寸。旧链接 #c52 与旧搜索名 C5-2 仅供兼容 |
| [C5 5301](https://liwenyu2002.github.io/zgca-campus-3d/#hall5301) 与 [D3 千人报告厅](https://liwenyu2002.github.io/zgca-campus-3d/#d3hall) | [学院活动安排](https://www.bza.edu.cn/detail/lkoj2rvzj4cyoxwfjts8ako13ajeolv0)标明会场。[论坛照片](https://www.bza.edu.cn/detail/9qxmzbodd3w7o9jrfw32ogejz6p97l02)能比对横向吊顶、柱屏、侧屏和舞台。 | 会场朝向、门厅至座席的路线及排数。千人报告厅是场馆名称 |
| [C7 大报告厅](https://liwenyu2002.github.io/zgca-campus-3d/#assembly) | [活动报道](https://www.sohu.com/a/1050759183_121106842)提供楼层线索。学院视频可见部分室内形态。 | 三层报告厅的比例与座位。视频中的另两处学习、讲堂场景暂放在 C7 一层 |
| [C8 会客区](https://liwenyu2002.github.io/zgca-campus-3d/#lounge) | [学院活动资料](https://www.bza.edu.cn/detail/0irussopwygqfrntqvfj6xkpotdz4j5q)提供 C8、C9 一层活动线索。 | 会客、项目展示、交流活动三处的具体房间与隔断，展板文字为示意 |
| [D5 中庭](https://liwenyu2002.github.io/zgca-campus-3d/#d5hall) | [北京市科委、中关村管委会](https://kw.beijing.gov.cn/ztzl/2026zgclt/2026zgcltwdlt/2026zgcltpthd/202603/t20260323_4564217.html)的参访路线标明北纬社区展厅位于 D5 地下一层。[大会报道及配图](https://xinwen.bjd.com.cn/content/s6ad49ad7e4b0e42f8f01ba71.html)与会期照片用于比对跨桥、采光顶与三屏舞台。 | 会场照片中缺少能同时辨认楼号和楼层的标识。模型暂将三屏舞台放在 D5 地下一层，座席、展板及活动平面均为推算 |
| [图书馆](https://liwenyu2002.github.io/zgca-campus-3d/#library) | [学院图文](https://www.bza.edu.cn/detail/e40937863150445c9d6c36409002b69b)提供局部陈设线索。 | 所在楼层、入口和书架分布均待核实，暂置于学院 B1 |
| [大悦城下沉庭院](https://liwenyu2002.github.io/zgca-campus-3d/#joycourt) | [建筑设计方项目实景](https://10design.co/zh/project/cofco-haidian-joy-city)和临街照片可见多层外廊、宽梯、扶梯与沿街商铺。 | 店铺开间、深度、品牌所在铺位、楼层高差会有出入，品牌也可能更替 |

## 影像能支持多细的判断

园区路网与屋面参考了[腾讯地图](https://map.qq.com/?center=116.226100,40.089600)、[北京市绿道示意图](https://ghzrzyw.beijing.gov.cn/zhengwuxinxi/ghcg/zxgh/202507/P020250725728103961357.pdf#page=99)及 [Esri World Imagery 影像元数据](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/3/query?geometry=116.2208%2C40.0877&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&returnGeometry=false&outFields=*&f=pjson)。

园区抽样点返回 Vantor Vivid Advanced，日期为 2026 年 1 月 12 日，源分辨率字段为 0.34 米，定位精度字段为 8.47 米，最高层级为 19。地图缩放到这一级时，本地单个显示像素约覆盖 0.23 米。继续放大不能提高源分辨率。这组数据适合比对楼群轮廓、道路弯折和连廊走向。屋檐下的门牌、栏杆和地下空间需另看实景。上述定位精度字段也不能当作模型的实测误差。

所有渲染图均由模型生成。窗后陈设、远处建筑、植物、天空、光照和旗面风场均有模拟成分。原始地图、学院照片与视频未随场景分发。更多依据见[资料与署名](CREDITS.md)。
