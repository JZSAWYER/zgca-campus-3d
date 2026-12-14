# 北京中关村学院 · 大牛房校园漫游

[进入校园](https://liwenyu2002.github.io/zgca-campus-3d/)　·　[俯瞰两区](https://liwenyu2002.github.io/zgca-campus-3d/#park)　·　[D5 玻璃中庭](https://liwenyu2002.github.io/zgca-campus-3d/#d5)　·　[海淀大悦城](https://liwenyu2002.github.io/zgca-campus-3d/#joy)　·　[下载模型和离线版](https://github.com/liwenyu2002/zgca-campus-3d/releases/latest)

![学院入口的 Blender 渲染](media/cover.jpg)

场景覆盖海淀大悦信息科技园 C、D 两区，连同周边住宅、海淀大悦城、绿道和水渠。可以在 C5 门前绕看旗帜，穿过下沉庭院和空中步道，或从 D5 广场出发探索 D 区。

## 从学院走到海淀大悦城

[从 C5 接驳口附近出发](https://liwenyu2002.github.io/zgca-campus-3d/#c5route)　·　[从 D1 看完整路线](https://liwenyu2002.github.io/zgca-campus-3d/#skyroute)　·　[俯看商场岔口](https://liwenyu2002.github.io/zgca-campus-3d/#fork)

在网页底栏选择「沿桥漫游」，可以沿着 D1、D3、C 区北庭、C5 和跨街连廊抵达大悦城二层。主桥、支路和楼梯共用同一套步行地面与碰撞数据。小地图上橙色的线表示主桥。

- 点站名或拖动进度条切换路段。默认以 4 倍速预览，点击倍速可切换到 2 倍速或正常步速。
- 按住画面拖动可以看向两侧。松开后，行进中的镜头会缓缓回正。暂停后可以停下来环视。
- 点击关闭或按 Esc 会留在桥面上，可以继续自由行走。

| D3 弯道 | 跨街连廊与二层店铺 |
|---|---|
| [![D3 弯道渲染](media/d3-bend.jpg)](https://liwenyu2002.github.io/zgca-campus-3d/#dwalk) | [![大悦城连廊渲染](media/plaza-view.jpg)](https://liwenyu2002.github.io/zgca-campus-3d/#mallwalk) |

## 观看

晴日盛夏模式下，站点下方的绿点表示该站支持 360° 光追全景。点击地图的绿圈也可直达对应视点。

| 区域 | 光追全景 |
|---|---|
| C 区 | [学院入口](https://liwenyu2002.github.io/zgca-campus-3d/#entry) · [三旗近景](https://liwenyu2002.github.io/zgca-campus-3d/#flags) · [学院广场](https://liwenyu2002.github.io/zgca-campus-3d/#square) · [彩绘连桥](https://liwenyu2002.github.io/zgca-campus-3d/#bridge) · [C2 北庭](https://liwenyu2002.github.io/zgca-campus-3d/#c2) |
| D 区 | [D5 玻璃中庭](https://liwenyu2002.github.io/zgca-campus-3d/#d5) · [D3 楼前广场](https://liwenyu2002.github.io/zgca-campus-3d/#d3) |
| 空中连廊 | [D 区弯道](https://liwenyu2002.github.io/zgca-campus-3d/#dwalk) · [C 区连廊](https://liwenyu2002.github.io/zgca-campus-3d/#skywalk) · [跨街段](https://liwenyu2002.github.io/zgca-campus-3d/#mallwalk) |
| 商业区 | [华为店前](https://liwenyu2002.github.io/zgca-campus-3d/#stores) · [大悦城双檐主入口](https://liwenyu2002.github.io/zgca-campus-3d/#joy) |

学院入口、广场、三旗近景和彩绘连桥四处全景中的旗帜实时随风变化。点击左上角的模式标签可以在固定视点全景和自由漫游间切换。步行、飞行、切换时刻或季节会自动进入实时三维。

| 操作 | 桌面 | 触屏 |
|---|---|---|
| 看向四周与变焦 | 拖动、滚轮 | 单指拖动、双指缩放 |
| 移动 | WASD 或方向键，按住 R 加速 | 左下摇杆 |
| 升高与下降 | 空格、Shift，按 G 落地 | 右侧箭头 |
| 切换地点 | 底栏分区、横向滚动站点或点选地图 | 底栏分区、左右滑动站点或点选地图 |
| 切换光照 | L 或光照菜单 | 光照菜单 |
| 隐藏界面 | H | 设置里的隐藏界面 |

浏览器需支持 WebGL 2，建议开启硬件加速。在自动导览中按空格暂停或继续，按 Esc 退出。

## 文件

- 单文件 HTML 内置脚本、贴图和全部全景，下载后直接用浏览器打开。
- Blender 工程保留光照、分组、相机、打包的纹理和 192 帧旗面动画。默认使用 CPU 以便跨平台打开，可切换到本机支持的 GPU 设备。
- GLB 适合导入通用三维软件，带 8 秒循环的 Wind 形态动画。灯光、玻璃、植被和天空效果会随查看器而变化。

## 运行与构建

使用 Node.js 安装依赖后构建。网页不需要后端，也不需要账号。

```sh
npm install
npm test
npm run build
python3 -m http.server 8080
```

运行测试会检查主桥与六条支路、六处楼梯以及镜头到达店前的连续性。构建后访问 [本地网页](http://localhost:8080/)。使用 `node build.mjs --offline` 可另建单文件版本。编辑 `src` 下的三维场景后重新构建网页。光追全景存放在 `media`，修改建筑后需用对应 Blender 机位重新渲染全景。相机在三维网页中使用 Y 轴向上，在 Blender 中对应坐标为 (x, -z, y)。

从发行版下载 Blender 工程，在项目根目录用下列命令重新渲染指定站点。命令会覆盖对应的全景文件。去掉站点参数即可渲染全部十二处。全景相机在 360° 集合里，入口和连桥等站点的旗面随网页实时绘制。

```sh
blender -b ZGCA-Campus.blend --python tools/render_panoramas.py -- skywalk dwalk mallwalk stores
npm run build
```

## 还原范围

这是非官方的外景重建。几何依据实景资料和公开地图手工推算，未采用激光扫描或实测图纸。楼号分配、立面细节、尺度、步道、商业标志和绿化有估计成分。窗后场景、季节、风场、远景为模拟内容。实时版使用简化植被与局部反射，切换模式时树木、光影与玻璃反射有差异。场景不含完整室内与地下商业空间，不适用于定位、导航或测量。

[参考资料与素材许可](CREDITS.md)
