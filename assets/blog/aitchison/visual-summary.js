// kit-data.js
/* Data shared by the figures, computed in tools/gen2.py: one query of a randomly initialised head (d = 128, phi = 1, seed 735),
   the theory curve of Eqs. 10-11 for d = 128, and the level sets of the three-token example. */
KIT.CASE = {"logits":[-0.1376,1.3197,1.2836,2.1227,-0.8277,1.1611,-0.3683,-0.1614,-0.061,0.6484,-0.4383,0.0794,-1.704,0.1739,-0.6528,-0.3841,-1.3188,0.4385,-1.5669,1.1676,-0.4929,0.0947,0.2625,-0.2225,-0.6949,-2.1046,-0.5671,1.2222,0.5677,-1.3825,-0.4731,-0.5391,-0.0529,-0.1288,0.6034,0.0501,-2.179,0.6377,-1.7883,0.3953,-1.1064,-0.5268,-0.1796,1.5877,-2.2962,0.0314,0.9152,-0.2417,-0.7342,-0.1842,-1.0203,1.0107,-0.6863,0.3138,-0.5649,-0.4116,1.0656,0.3394,1.3721,0.5363,-0.8982,-0.0982,0.8584,-0.1307],"unscaled":{"8":{"pA":0.3841,"pB":0.1721,"ratio":2.2321,"pmax":0.3841,"argmax":4,"logg":-2.5306,"logpmax":-0.957,"m":1.5737,"sd":0.9809,"lpmin":-3.9073},"16":{"pA":0.289,"pB":0.1295,"ratio":2.2321,"pmax":0.289,"argmax":4,"logg":-3.2357,"logpmax":-1.2413,"m":1.9943,"sd":0.9346,"lpmin":-5.068},"32":{"pA":0.1825,"pB":0.0818,"ratio":2.2321,"pmax":0.1825,"argmax":4,"logg":-3.9345,"logpmax":-1.7008,"m":2.2338,"sd":0.9592,"lpmin":-5.928},"64":{"pA":0.0958,"pB":0.0429,"ratio":2.2321,"pmax":0.0958,"argmax":4,"logg":-4.5789,"logpmax":-2.3458,"m":2.2331,"sd":0.9426,"lpmin":-6.7647},"512":{"pA":0.0091,"pB":0.0041,"ratio":2.2321,"pmax":0.0215,"argmax":82,"logg":-6.7587,"logpmax":-3.8417,"m":2.917,"sd":1.0313,"lpmin":-9.7261},"4096":{"pA":0.0012,"pB":0.0005,"ratio":2.2321,"pmax":0.0052,"argmax":1973,"logg":-8.8495,"logpmax":-5.2619,"m":3.5877,"sd":1.0272,"lpmin":-12.446}},"scaled":{"8":{"T":2.8841,"logg":-4.7648,"logpmax":-0.2263,"pmax":0.7975,"m":4.5385},"64":{"T":4.0787,"logg":-9.4076,"logpmax":-0.2996,"pmax":0.7411,"m":9.108},"512":{"T":4.9953,"logg":-15.1741,"logpmax":-0.6027,"pmax":0.5473,"m":14.5714},"4096":{"T":5.7681,"logg":-21.415,"logpmax":-0.721,"pmax":0.4862,"m":20.694}}};
KIT.CURVE = {"pts":[[2,0.56309,0.4277],[3,0.72219,0.38093],[4,0.79633,0.34039],[5,0.83911,0.30967],[6,0.86693,0.28594],[8,0.90094,0.2516],[10,0.92095,0.22773],[12,0.93412,0.20999],[16,0.9504,0.18506],[20,0.96007,0.16814],[25,0.96775,0.15314],[32,0.97444,0.13861],[40,0.9792,0.12717],[50,0.98299,0.11718],[64,0.9863,0.10765],[80,0.98866,0.10028],[100,0.99054,0.09395],[128,0.99219,0.08804],[160,0.99336,0.08356],[200,0.9943,0.07979],[256,0.99512,0.07633],[320,0.99571,0.07377],[400,0.99618,0.07165],[512,0.99659,0.06974],[640,0.99688,0.06834],[800,0.99711,0.0672],[1024,0.99732,0.06619],[1500,0.99755,0.06502],[2048,0.99768,0.06434],[3000,0.9978,0.06374],[4096,0.99787,0.0634],[6000,0.99792,0.06309],[8192,0.99796,0.06292],[12000,0.99799,0.06277],[16384,0.998,0.06268],[24000,0.99802,0.0626],[32768,0.99803,0.06256],[50000,0.99803,0.06252],[65536,0.99804,0.0625]],"limit":0.99805};
KIT.TERN = {"kl":[[0.7047,0.0381],[0.6935,0.0344],[0.6821,0.0311],[0.6704,0.0281],[0.6587,0.0254],[0.6467,0.023],[0.6346,0.0209],[0.6224,0.019],[0.61,0.0173],[0.5975,0.0159],[0.5849,0.0146],[0.5722,0.0136],[0.5593,0.0127],[0.5464,0.0121],[0.5333,0.0115],[0.5202,0.0112],[0.507,0.011],[0.4936,0.011],[0.4802,0.0112],[0.4667,0.0115],[0.4547,0.012],[0.441,0.0127],[0.4289,0.0135],[0.4166,0.0145],[0.4025,0.0159],[0.39,0.0173],[0.3791,0.0188],[0.3664,0.0207],[0.3534,0.023],[0.3421,0.0253],[0.3306,0.0278],[0.3189,0.0308],[0.3069,0.0343],[0.2966,0.0376],[0.2849,0.0419],[0.2744,0.0462],[0.2638,0.0511],[0.254,0.0563],[0.2441,0.0622],[0.2338,0.0693],[0.2247,0.0765],[0.2164,0.0842],[0.2076,0.0938],[0.2003,0.1034],[0.1937,0.114],[0.188,0.1256],[0.1836,0.1371],[0.1803,0.1487],[0.178,0.1602],[0.1765,0.1718],[0.1758,0.1833],[0.1758,0.1949],[0.1764,0.2064],[0.1776,0.2179],[0.1793,0.2295],[0.1815,0.241],[0.1841,0.2526],[0.1871,0.2641],[0.1904,0.2757],[0.1941,0.2872],[0.1981,0.2988],[0.2024,0.3103],[0.207,0.3219],[0.2118,0.3334],[0.2169,0.345],[0.2223,0.3565],[0.2278,0.3681],[0.2336,0.3796],[0.2395,0.3912],[0.2457,0.4027],[0.252,0.4142],[0.2585,0.4258],[0.2653,0.4373],[0.2722,0.4489],[0.2785,0.459],[0.2858,0.4705],[0.293,0.4815],[0.3002,0.4922],[0.3073,0.5023],[0.3146,0.5124],[0.3222,0.5225],[0.3301,0.5326],[0.3383,0.5427],[0.3457,0.5514],[0.3534,0.56],[0.3618,0.5689],[0.3702,0.5774],[0.3794,0.586],[0.3876,0.5932],[0.3968,0.6008],[0.4061,0.6077],[0.4166,0.6147],[0.4265,0.6207],[0.4363,0.6258],[0.4475,0.6307],[0.458,0.6345],[0.4699,0.6378],[0.4811,0.6399],[0.4935,0.6411],[0.5068,0.6411],[0.5194,0.6398],[0.5314,0.6375],[0.5429,0.6343],[0.5538,0.6302],[0.5644,0.6254],[0.5746,0.62],[0.5845,0.614],[0.5941,0.6075],[0.6034,0.6006],[0.6125,0.5932],[0.6213,0.5854],[0.6299,0.5772],[0.6384,0.5687],[0.6466,0.56],[0.6547,0.5509],[0.6627,0.5415],[0.6704,0.5319],[0.6781,0.5221],[0.6856,0.5121],[0.693,0.5018],[0.7003,0.4913],[0.7075,0.4807],[0.7146,0.4699],[0.7216,0.4589],[0.7285,0.4477],[0.7353,0.4364],[0.742,0.4249],[0.7486,0.4132],[0.7551,0.4014],[0.7607,0.3908],[0.7669,0.3786],[0.7723,0.3678],[0.7784,0.3552],[0.7835,0.3439],[0.7886,0.3324],[0.7935,0.3207],[0.7978,0.3099],[0.8021,0.2981],[0.806,0.2869],[0.81,0.2743],[0.8133,0.2627],[0.816,0.2523],[0.8187,0.2402],[0.8207,0.2293],[0.8224,0.2178],[0.8236,0.2055],[0.8242,0.1948],[0.8242,0.1833],[0.8234,0.1704],[0.8219,0.1591],[0.8196,0.148],[0.8162,0.1365],[0.8115,0.1244],[0.8061,0.1136],[0.7991,0.1026],[0.7915,0.0927],[0.7833,0.0839],[0.7745,0.0759],[0.7654,0.0687],[0.7558,0.0621],[0.7459,0.0562],[0.7356,0.0509],[0.7251,0.046],[0.7143,0.0416]],"da1":[[0.6375,0.5932],[0.6458,0.5788],[0.6542,0.5644],[0.6625,0.5499],[0.6708,0.5355],[0.6792,0.5211],[0.6875,0.5066],[0.6958,0.4922],[0.7042,0.4778],[0.7125,0.4633],[0.7208,0.4489],[0.7291,0.4345],[0.7375,0.42],[0.7458,0.4056],[0.7541,0.3912],[0.7625,0.3767],[0.7708,0.3623],[0.7792,0.3479],[0.7875,0.3334],[0.795,0.3204],[0.8033,0.306],[0.8117,0.2916],[0.82,0.2771],[0.8283,0.2627],[0.8367,0.2483],[0.845,0.2338],[0.8533,0.2194],[0.8616,0.205],[0.8699,0.1905],[0.8781,0.1761],[0.8864,0.1617],[0.8945,0.1472],[0.9026,0.1328],[0.9107,0.1184],[0.9185,0.1039],[0.9262,0.0895],[0.9334,0.0751],[0.9399,0.0606],[0.9445,0.0462],[0.9427,0.0318],[0.9308,0.0245],[0.9158,0.0215],[0.8999,0.02],[0.8827,0.0191],[0.8674,0.0185],[0.8505,0.0182],[0.8337,0.0179],[0.8169,0.0177],[0.8001,0.0176],[0.7834,0.0175],[0.7667,0.0174],[0.75,0.0174],[0.7333,0.0173],[0.7167,0.0173],[0.7017,0.0173],[0.685,0.0173],[0.6683,0.0173],[0.6517,0.0173],[0.635,0.0173],[0.6183,0.0173],[0.6017,0.0173],[0.585,0.0173],[0.5683,0.0173],[0.5517,0.0173],[0.535,0.0173],[0.5183,0.0173],[0.5017,0.0173],[0.485,0.0173],[0.4683,0.0173],[0.4517,0.0173],[0.435,0.0173],[0.4183,0.0173],[0.4017,0.0173],[0.3867,0.0173],[0.37,0.0173],[0.3533,0.0173],[0.3367,0.0173],[0.32,0.0173],[0.3033,0.0173],[0.2867,0.0173],[0.27,0.0173],[0.2534,0.0174],[0.2367,0.0174],[0.2201,0.0175],[0.2035,0.0175],[0.1869,0.0177],[0.1703,0.0178],[0.1538,0.0181],[0.1373,0.0184],[0.1209,0.0189],[0.1047,0.0197],[0.0888,0.021],[0.0735,0.0234],[0.06,0.0289],[0.055,0.0432],[0.0587,0.057],[0.0651,0.072],[0.072,0.086],[0.0791,0.0996],[0.0872,0.1145],[0.0954,0.1292],[0.1036,0.1439],[0.1118,0.1585],[0.1201,0.173],[0.1284,0.1875],[0.1367,0.202],[0.145,0.2165],[0.1533,0.2309],[0.1608,0.2439],[0.1692,0.2584],[0.1775,0.2728],[0.1858,0.2872],[0.1942,0.3017],[0.2025,0.3161],[0.2108,0.3305],[0.2192,0.345],[0.2275,0.3594],[0.2358,0.3738],[0.2442,0.3883],[0.2525,0.4027],[0.2608,0.4171],[0.2692,0.4315],[0.2775,0.446],[0.2858,0.4604],[0.2942,0.4749],[0.3025,0.4893],[0.3108,0.5037],[0.3184,0.5168],[0.3267,0.5312],[0.335,0.5456],[0.3433,0.56],[0.3517,0.5745],[0.36,0.5889],[0.3683,0.6033],[0.3767,0.6178],[0.385,0.6322],[0.3934,0.6466],[0.4017,0.6609],[0.4101,0.6753],[0.4185,0.6896],[0.4269,0.7039],[0.4354,0.7182],[0.4439,0.7323],[0.4525,0.7463],[0.4612,0.7601],[0.4701,0.7735],[0.4795,0.7861],[0.49,0.7967],[0.5048,0.7996],[0.5162,0.791],[0.5256,0.7794],[0.5347,0.7664],[0.544,0.752],[0.552,0.739],[0.5608,0.7246],[0.5694,0.7101],[0.5779,0.6957],[0.5864,0.6813],[0.5948,0.6668],[0.6032,0.6524],[0.6116,0.638],[0.62,0.6235],[0.6275,0.6105],[0.6358,0.5961]],"da2":[[0.5796,0.5752],[0.5862,0.5658],[0.5922,0.5571],[0.599,0.547],[0.6048,0.5384],[0.6113,0.5283],[0.6169,0.5196],[0.6233,0.5095],[0.6296,0.4994],[0.6358,0.4893],[0.6411,0.4806],[0.6473,0.4705],[0.6533,0.4604],[0.6594,0.4503],[0.6654,0.4402],[0.6713,0.4301],[0.6773,0.42],[0.6832,0.4099],[0.689,0.3998],[0.6948,0.3897],[0.7006,0.3796],[0.7064,0.3695],[0.7121,0.3594],[0.7178,0.3493],[0.7234,0.3392],[0.729,0.3291],[0.7346,0.319],[0.7401,0.3089],[0.7455,0.2988],[0.7509,0.2887],[0.7563,0.2786],[0.7615,0.2685],[0.7667,0.2584],[0.7718,0.2483],[0.7768,0.2382],[0.7816,0.2281],[0.7863,0.2179],[0.7908,0.2078],[0.7951,0.1977],[0.7991,0.1876],[0.8027,0.1775],[0.806,0.1674],[0.8087,0.1573],[0.8107,0.1472],[0.8116,0.1371],[0.8112,0.127],[0.8086,0.1169],[0.8026,0.1068],[0.795,0.0996],[0.7859,0.094],[0.777,0.09],[0.7667,0.0866],[0.7568,0.084],[0.7473,0.082],[0.7362,0.0801],[0.7253,0.0785],[0.7146,0.0772],[0.7039,0.0761],[0.6925,0.0751],[0.6812,0.0742],[0.6708,0.0735],[0.6587,0.0728],[0.6467,0.0722],[0.6364,0.0718],[0.6245,0.0713],[0.6126,0.0709],[0.6025,0.0706],[0.5906,0.0704],[0.5788,0.0701],[0.567,0.0699],[0.5553,0.0698],[0.5435,0.0696],[0.5318,0.0695],[0.5201,0.0695],[0.5084,0.0694],[0.4967,0.0694],[0.4851,0.0694],[0.4735,0.0695],[0.4618,0.0696],[0.4502,0.0697],[0.4387,0.0698],[0.4271,0.07],[0.4155,0.0702],[0.404,0.0705],[0.3925,0.0708],[0.3811,0.0711],[0.3696,0.0715],[0.3582,0.072],[0.3469,0.0725],[0.3356,0.0731],[0.3243,0.0738],[0.3131,0.0746],[0.3019,0.0755],[0.2909,0.0766],[0.2799,0.0778],[0.2691,0.0793],[0.2584,0.0809],[0.2479,0.083],[0.2376,0.0854],[0.2277,0.0884],[0.2181,0.0921],[0.2092,0.0967],[0.2011,0.1029],[0.1942,0.1112],[0.19,0.1213],[0.1884,0.1327],[0.1887,0.1421],[0.1903,0.1525],[0.1927,0.1628],[0.1955,0.1723],[0.1993,0.1832],[0.2028,0.1925],[0.2069,0.2025],[0.2117,0.2135],[0.2161,0.2232],[0.2206,0.2327],[0.226,0.2437],[0.2306,0.253],[0.2361,0.2638],[0.2408,0.2729],[0.2463,0.2835],[0.2519,0.294],[0.2575,0.3045],[0.2624,0.3134],[0.2681,0.3238],[0.2738,0.3341],[0.2795,0.3444],[0.2852,0.3547],[0.291,0.3649],[0.2968,0.3751],[0.3026,0.3852],[0.3084,0.3954],[0.3142,0.4055],[0.3201,0.4155],[0.326,0.4256],[0.3319,0.4356],[0.3378,0.4455],[0.3437,0.4555],[0.3496,0.4654],[0.3556,0.4753],[0.3616,0.4851],[0.3676,0.4949],[0.3737,0.5046],[0.3797,0.5143],[0.3859,0.5239],[0.392,0.5334],[0.3982,0.5429],[0.4045,0.5523],[0.4108,0.5615],[0.4172,0.5707],[0.4237,0.5796],[0.4303,0.5884],[0.437,0.597],[0.4439,0.6053],[0.451,0.6132],[0.4583,0.6207],[0.466,0.6275],[0.4742,0.6335],[0.4831,0.6384],[0.4929,0.6415],[0.5044,0.6419],[0.5144,0.6394],[0.5234,0.6351],[0.5317,0.6293],[0.5401,0.6221],[0.5474,0.6149],[0.5544,0.6073],[0.5614,0.599],[0.5683,0.5903],[0.5748,0.5817]]};
KIT.H4 = {"cloud":[[0.34,0.205,-1.53],[-0.67,0.428,-0.198],[0.23,-0.013,0.83],[0.045,0.094,0.933],[-1.055,0.855,-0.211],[-0.537,-0.19,-0.916],[-1.06,-0.199,-1.33],[-0.388,-0.056,-1.073],[1.304,0.054,-0.552],[0.39,1.242,-1.142],[0.054,-0.842,1.019],[-1.209,0.915,0.351],[0.703,1.257,-1.031],[1.319,-1.052,1.063],[0.494,-0.726,-0.306],[-0.514,0.961,0.258],[-0.86,0.748,0.267],[-1.298,-0.671,-0.139],[-0.531,-0.949,-1.508],[0.473,-2.046,-0.218],[0.657,1.954,0.947],[-0.936,-0.06,-1.218],[-0.114,-0.428,-0.615],[-0.281,-0.36,-0.761],[-1.113,-0.315,1.378],[-1.747,1.027,0.222],[0.193,0.753,0.674],[0.173,-0.9,-0.003],[1.748,-0.718,-0.03],[-0.458,0.712,0.674],[0.614,0.82,-0.309],[0.094,0.338,-0.304],[-0.276,0.068,-0.523],[-1.653,-1.355,-0.496],[-0.676,-0.756,1.978],[0.638,0.936,-2.011],[-0.129,-0.028,-0.045],[1.022,-0.655,0.683],[-0.386,-0.98,0.106],[0.359,0.367,0.144],[-0.252,-0.583,0.3],[0.518,-1.392,0.825],[-0.368,0.169,-0.197],[0.816,0.321,0.544],[1.258,0.046,1.222],[-1.102,0.648,1.345],[-0.191,0.497,-0.291],[0.26,1.018,-0.555]],"hi":[-1.1121,-1.1482,-0.3091],"hiClr":[-1.2847,0.1727,0.1365,0.9756],"axes":[[0.5,0.5,0.5],[0.5,-0.5,-0.5],[-0.5,0.5,-0.5],[-0.5,-0.5,0.5]]};

// kit-page.js
/* Pieces shared by the figures of this page: text with raised and lowered parts, the softmax of the query's scores
   with tokens that arrive gradually, and a light frame for a picture taken from the paper. */
Object.assign(KIT, (() => {
  const {set, mk} = AF;

  // Text with superscripts and subscripts: parts = [[text, attrs, "sup" | "sub" | undefined], ...]
  function formula(parent, parts, a) {
    const e = mk(parent, "text", a);
    let shift = 0;
    parts.forEach(([s, at, pos]) => {
      const want = pos === "sup" ? -5.5 : pos === "sub" ? 3.5 : 0;
      const t = mk(e, "tspan", Object.assign({dy: want - shift}, pos ? {"font-size": 9.5} : {}, at || {}));
      t.textContent = s;
      shift = want;
    });
    return e;
  }

  // Attention weights of the query of Fig. 1 when token j has "arrived" to the extent w[j] (0..1): a token that is
  // half there adds half its exponential to the sum. Returns the weights of all tokens.
  function weights(w) {
    const a = KIT.CASE.logits, ex = a.map(v => Math.exp(v));
    let z = 0;
    ex.forEach((e, j) => { z += e * w[j]; });
    return ex.map(e => e / z);
  }

  // The usual italic symbol with a subscript, e.g. sym(g, "p", "i", {...})
  function sym(parent, s, sub, a) {
    return formula(parent, [[s, {"font-style": "italic"}], [sub, {"font-style": "italic"}, "sub"]], a);
  }

  // A short paragraph on the stage: one text element per line, so that each line can carry its own styling.
  // lines = [string | parts for formula(), ...]; returns the group.
  function lines(parent, x, y, rows, a, lh) {
    const g = mk(parent, "g");
    rows.forEach((r, i) => {
      const at = Object.assign({x, y: y + i * (lh || 16)}, a || {});
      if (typeof r === "string") { const e = mk(g, "text", at); e.textContent = r; }
      else formula(g, r, at);
    });
    return g;
  }

  return {formula, weights, sym, lines};
})());

// fig1.js
/* Fig. 1: one query's attention weights with 8 tokens, then 64. Every weight shrinks by the same factor; the ratio of
   A (token 4) to B (token 2) stays 2.23. Weights are computed from the invented logits in kit-data.js. */
(() => {
  const {set, mk, txt, ease, mix, rgb, stagger, caps} = AF, P = PAL;
  const X0 = 100, X1 = 478, BASE = 236, SC = 380, AX = 82;      // bars area, baseline, px per unit weight, axis x
  const A = 3, B = 1, N = 64;
  const RED = rgb(P.RED), BLUE = rgb(P.BLUE);
  let el;

  const center = (i, sw) => X0 + (i + 0.5) * sw;

  function build(root) {
    el = {};
    el.title = caps(root, "ATTENTION WEIGHTS OF ONE QUERY", X0 - 18, 28, P.INK, "start");
    // axis
    el.axis = mk(root, "g");
    mk(el.axis, "line", {x1: AX, x2: AX, y1: BASE, y2: BASE - 0.4 * SC - 4, stroke: "#c8c8c8", "stroke-width": 1});
    mk(el.axis, "line", {x1: AX, x2: X1 + 4, y1: BASE, y2: BASE, stroke: "#c8c8c8", "stroke-width": 1});
    [0, 0.1, 0.2, 0.3, 0.4].forEach(v => {
      mk(el.axis, "line", {x1: AX - 4, x2: AX, y1: BASE - v * SC, y2: BASE - v * SC, stroke: "#c8c8c8"});
      txt(el.axis, v ? v.toFixed(1) : "0", {x: AX - 8, y: BASE - v * SC + 3.6, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    });
    el.wlab = txt(root, "weight", {x: AX, y: BASE - 0.4 * SC - 12, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    // bars: one element per token for the whole figure
    el.bars = [];
    for (let j = 0; j < N; j++) {
      const hl = j === A || j === B;
      el.bars.push(mk(root, "rect", {y: BASE, height: 0, rx: 1.5, fill: hl ? "#a9adb6" : rgb(P.KNOWN)}));
    }
    el.idx = [];
    for (let j = 0; j < 8; j++) el.idx.push(txt(root, String(j + 1), {y: BASE + 15, "text-anchor": "middle", "font-size": 10.5, fill: P.MID}));
    el.first = txt(root, "1", {x: center(0, (X1 - X0) / N), y: BASE + 15, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.last = txt(root, "64", {x: center(N - 1, (X1 - X0) / N), y: BASE + 15, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.newl = txt(root, "56 new tokens", {x: (center(8, (X1 - X0) / N) + X1) / 2, y: BASE + 30, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.newb = mk(root, "path", {fill: "none", stroke: P.SOFT, "stroke-width": 1});
    el.A = txt(root, "A", {"text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: P.INK});
    el.B = txt(root, "B", {"text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: P.INK});
    // the ratio: a bracket from B to A that follows the bars
    el.br = mk(root, "path", {fill: "none", stroke: BLUE, "stroke-width": 1.4, "stroke-linejoin": "round", pathLength: 1});
    el.brl = KIT.formula(root, [["p", {"font-style": "italic"}], ["A", {}, "sub"], [" / ", {}], ["p", {"font-style": "italic"}], ["B", {}, "sub"], [" = 2.23", {}]],
      {"font-size": 12.5, "font-weight": 700, fill: BLUE});

    // right panel: the formula and a small table, 8 tokens and 64 tokens
    const TX = 506, C1 = 596, C2 = 656;
    el.form = KIT.formula(root, [["p", {"font-style": "italic"}], ["i", {"font-style": "italic"}, "sub"], [" = e"], ["a", {"font-style": "italic"}, "sup"], ["i", {"font-style": "italic", "font-size": 7.5, dy: 2}, ""],
      [" / ", {dy: 3.5}], ["Σ", {fill: RED}], ["j", {"font-style": "italic", fill: RED}, "sub"], [" e", {fill: RED}], ["a", {"font-style": "italic", fill: RED}, "sup"], ["j", {"font-style": "italic", "font-size": 7.5, dy: 2, fill: RED}, ""]],
      {x: TX, y: 54, "font-size": 12.5, fill: P.INK});
    el.h1 = caps(root, "8 TOKENS", C1, 94, P.MID, "end");
    el.h2 = caps(root, "64", C2, 94, P.MID, "end");
    el.rows = [];
    const row = (y, label, v1, v2, color, bold) => {
      const r = {lab: label(y), v1: txt(root, v1, {x: C1, y, "text-anchor": "end", "font-size": 12.5, fill: color, "font-weight": bold ? 700 : 400}),
        v2: txt(root, v2, {x: C2, y, "text-anchor": "end", "font-size": 12.5, fill: color, "font-weight": bold ? 700 : 400})};
      el.rows.push(r);
      return r;
    };
    el.rZ = row(120, y => KIT.formula(root, [["Σ"], ["j", {"font-style": "italic"}, "sub"], [" e"], ["a", {"font-style": "italic"}, "sup"], ["j", {"font-style": "italic", "font-size": 7.5, dy: 2}, ""]], {x: TX, y, "font-size": 12.5, fill: RED}), "21.8", "87.2", RED);
    el.rA = row(146, y => KIT.sym(root, "p", "A", {x: TX, y, "font-size": 12.5, fill: P.INK}), "0.384", "0.096", P.INK);
    el.rB = row(172, y => KIT.sym(root, "p", "B", {x: TX, y, "font-size": 12.5, fill: P.INK}), "0.172", "0.043", P.INK);
    el.rR = row(198, y => KIT.formula(root, [["p", {"font-style": "italic"}], ["A", {}, "sub"], [" / ", {}], ["p", {"font-style": "italic"}], ["B", {}, "sub"]], {x: TX, y, "font-size": 12.5, fill: BLUE}), "2.23", "2.23", BLUE, true);
    el.hl = mk(root, "rect", {x: TX - 6, y: 183, width: C2 - TX + 10, height: 22, rx: 5, fill: rgb(P.BLUE_T)});
    root.insertBefore(el.hl, root.firstChild);
    el.div = txt(root, "sum ×4.0, every weight ×0.25", {x: TX, y: 232, "font-size": 10.5, fill: RED});

    AF.note(el.title, "One query", "A query of a randomly initialised attention head. The query and every key are independent standard Gaussian vectors of dimension d = 128, the setting of the paper's theory. Each score is a = q·k/√d.", "invented for illustration");
    AF.note(el.form, "Softmax", "Each weight is the exponential of the token's score divided by the sum of these exponentials over all tokens in the context, so the weights are positive and add up to one.", "Sec. 3 of the paper");
    AF.note(el.rZ.lab, "The sum", "The sum of the exponentials of the scores over the context. Every new token adds to it, so it grows with the context length L, and every weight is divided by it.");
    AF.note(el.rR.lab, "Ratio of two weights", "p_A / p_B = e^(a_A) / e^(a_B) = e^(a_A − a_B): the sum cancels. Here the scores differ by 0.80, and e^0.80 = 2.23.", "computed from the invented scores");
    AF.note(el.rA.lab, "Weight of A", "Token 4. It has the largest weight with 8 tokens and still with 64.");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.title, {opacity: E(0.1, 0.5)});
    set(el.axis, {opacity: E(0.2, 0.6)}); set(el.wlab, {opacity: E(0.2, 0.6)});
    // layout: 8 slots, then 64
    const u = E(6.2, 7.4), sw = mix([(X1 - X0) / 8], [(X1 - X0) / N], u)[0], bw = mix([30], [4.4], u)[0];
    // arrival of tokens 9..64
    const w = [];
    for (let j = 0; j < N; j++) w.push(j < 8 ? 1 : stagger(t, j - 8, 7.5, 0.028, 0.3));
    const p = KIT.weights(w);
    for (let j = 0; j < N; j++) {
      const grow = j < 8 ? stagger(t, j, 0.5, 0.1, 0.5) : w[j];
      const h = p[j] * SC * grow;
      set(el.bars[j], {x: center(j, sw) - bw / 2, width: bw, y: BASE - h, height: Math.max(0, h), opacity: j < 8 ? (grow > 0.001 ? 1 : 0) : w[j]});
    }
    el.idx.forEach((e, j) => set(e, {x: center(j, (X1 - X0) / 8), opacity: stagger(t, j, 0.6, 0.1, 0.3) * (1 - E(6.1, 6.4))}));
    set(el.first, {opacity: E(9.4, 9.8)}); set(el.last, {opacity: E(9.5, 9.9)});
    const nx0 = center(8, (X1 - X0) / N) - 3, nx1 = X1, ny = BASE + 22;
    set(el.newb, {d: "M" + nx0 + " " + (ny - 3) + "V" + ny + "H" + nx1 + "V" + (ny - 3), opacity: E(9.6, 10.0)});
    set(el.newl, {opacity: E(9.6, 10.0)});
    // A and B letters above their bars
    const top = j => BASE - p[j] * SC * (j < 8 ? stagger(t, j, 0.5, 0.1, 0.5) : 1);
    const ax = center(A, sw), bx = center(B, sw);
    set(el.A, {x: ax, y: top(A) - 6, opacity: E(1.7, 2.0)});
    set(el.B, {x: bx, y: top(B) - 6, opacity: E(1.8, 2.1)});
    // bracket from above B to above A
    const yb = top(A) - 26;
    set(el.br, {d: "M" + bx + " " + (top(B) - 20) + "V" + yb + "H" + ax + "V" + (top(A) - 20), "stroke-dasharray": E(3.8, 4.4) + " 1", opacity: E(3.8, 3.9)});
    set(el.brl, {x: ax + 10, y: yb + 4.5, opacity: E(4.3, 4.7)});
    // right panel
    set(el.form, {opacity: E(2.0, 2.4)});
    set(el.h1, {opacity: E(2.3, 2.6)});
    [el.rZ, el.rA, el.rB].forEach((r, i) => { set(r.lab, {opacity: stagger(t, i, 2.4, 0.2, 0.35)}); set(r.v1, {opacity: stagger(t, i, 2.5, 0.2, 0.35)}); });
    set(el.rR.lab, {opacity: E(4.7, 5.0)}); set(el.rR.v1, {opacity: E(4.8, 5.1)});
    set(el.h2, {opacity: E(9.7, 10.0)});
    [el.rZ, el.rA, el.rB].forEach((r, i) => set(r.v2, {opacity: stagger(t, i, 9.9, 0.25, 0.35)}));
    set(el.div, {opacity: E(10.7, 11.1)});
    set(el.rR.v2, {opacity: E(11.6, 12.0)});
    set(el.hl, {opacity: E(12.0, 12.5)});
  }

  AF.run({id: "fig-shrink", T: 14.6, starts: [0, 3.6, 6.0, 11.4], rest: 13.8, build, draw});
})();

// fig2.js
/* Fig. 2: the same query's weights on a log scale, 8 tokens and 64. Centring removes the shift with context length; the
   root mean square of what is left is the normalised Aitchison distance to uniform; temperature T = 2 doubles it. */
(() => {
  const {set, mk, txt, ease, rgb, stagger, caps} = AF, P = PAL;
  const S = 46, XR = 532, XC = 340, YR = [122, 200], AY = 252;   // px per unit of log, where log p = 0, the centre, row y, axis y
  const A = 3, B = 1;
  const RED = rgb(P.RED), BLUE = rgb(P.BLUE), GRN = rgb(P.GRN);
  const lsm = a => { const m = Math.max(...a), z = m + Math.log(a.reduce((s, v) => s + Math.exp(v - m), 0)); return a.map(v => v - z); };
  const lp = [lsm(KIT.CASE.logits.slice(0, 8)), lsm(KIT.CASE.logits.slice(0, 64))];
  const mean = lp.map(r => r.reduce((s, v) => s + v, 0) / r.length);
  const rms = lp.map((r, k) => Math.sqrt(r.reduce((s, v) => s + (v - mean[k]) ** 2, 0) / r.length));
  let el;

  function build(root) {
    el = {};
    el.title = caps(root, "LOG-WEIGHTS OF THE SAME QUERY", 24, 28, P.INK, "start");
    el.rowl = ["8 TOKENS", "64 TOKENS"].map((s, k) => caps(root, s, 24, YR[k] + 4, P.MID, "start"));
    // centre line (after centring) and the bands of the spread, behind the dots
    el.cl = mk(root, "line", {x1: XC, x2: XC, y1: 70, y2: 226, stroke: P.SOFT, "stroke-width": 1, "stroke-dasharray": "3 3"});
    el.uni = txt(root, "uniform attention", {x: XC, y: 62, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.band = YR.map(y => mk(root, "rect", {y: y - 9, height: 18, rx: 4, fill: rgb(P.BLUE_T)}));
    el.bandl = YR.map(y => mk(root, "line", {y1: y + 13, y2: y + 13, stroke: BLUE, "stroke-width": 1.6}));
    // old axis: log p; new axis: centred log-weight
    el.ax1 = mk(root, "g");
    mk(el.ax1, "line", {x1: XR - 7 * S, x2: XR, y1: AY, y2: AY, stroke: "#c8c8c8"});
    for (let v = -7; v <= 0; v++) {
      mk(el.ax1, "line", {x1: XR + v * S, x2: XR + v * S, y1: AY, y2: AY + 4, stroke: "#c8c8c8"});
      txt(el.ax1, v ? "−" + (-v) : "0", {x: XR + v * S, y: AY + 16, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    }
    el.ax1l = KIT.formula(el.ax1, [["log ", {}], ["p", {"font-style": "italic"}], ["i", {"font-style": "italic"}, "sub"]], {x: XR + 14, y: AY + 4, "font-size": 12, fill: P.MID});
    el.ax2 = mk(root, "g");
    mk(el.ax2, "line", {x1: XC - 5 * S, x2: XC + 5 * S, y1: AY, y2: AY, stroke: "#c8c8c8"});
    for (let v = -5; v <= 5; v++) {
      mk(el.ax2, "line", {x1: XC + v * S, x2: XC + v * S, y1: AY, y2: AY + 4, stroke: "#c8c8c8"});
      txt(el.ax2, v < 0 ? "−" + (-v) : String(v), {x: XC + v * S, y: AY + 16, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    }
    el.ax2l = txt(el.ax2, "centred log-weight, clr(p)", {x: XC + 5 * S, y: AY - 8, "text-anchor": "end", "font-size": 12, fill: P.MID});
    // dots: one per token per row
    el.dots = lp.map((r, k) => r.map((v, j) => mk(root, "circle", {cy: YR[k], r: k ? 3.6 : 4.6, fill: j === A || j === B ? "#8f939c" : "#c9ccd3",
      stroke: "#fff", "stroke-width": 0.8})));
    // geometric mean: a red tick per row
    el.mt = YR.map(y => mk(root, "line", {y1: y - 14, y2: y + 14, stroke: RED, "stroke-width": 2}));
    el.ml = mean.map((m, k) => txt(root, "mean " + ("−" + (-m).toFixed(2)), {y: YR[k] + 27, "text-anchor": "middle", "font-size": 10.5, fill: RED}));
    // A and B, and the gap between them
    el.ab = YR.map(y => [txt(root, "A", {y: y - 10, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: P.INK}),
      txt(root, "B", {y: y - 10, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: P.INK})]);
    el.gap = YR.map(y => mk(root, "path", {fill: "none", stroke: BLUE, "stroke-width": 1.3}));
    el.gapl = YR.map(y => txt(root, "0.80", {y: y - 33, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: BLUE}));
    el.gapl2 = YR.map(y => txt(root, "1.61", {y: y - 33, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: GRN}));
    // the spread, on the right
    el.dl = rms.map((v, k) => KIT.formula(root, [["d", {"font-style": "italic"}], ["A", {}, "sub"], [" = " + v.toFixed(2), {}]], {x: 572, y: YR[k] + 4, "font-size": 12.5, "font-weight": 700, fill: BLUE}));
    el.bars = YR.map(y => mk(root, "line", {x1: 573, x2: 579, y1: y - 9.5, y2: y - 9.5, stroke: BLUE, "stroke-width": 1.2}));
    el.tl = rms.map((v, k) => txt(root, "×2 = " + (2 * v).toFixed(2), {x: 572, y: YR[k] + 20, "font-size": 12, "font-weight": 700, fill: GRN}));
    el.T = caps(root, "INVERSE TEMPERATURE T = 2", 656, 28, GRN, "end");

    AF.note(el.ml[0], "Mean log-weight", "The mean of the log-weights is the log of their geometric mean g(p). It falls as the context grows: −2.53 with 8 tokens, −4.58 with 64.", "computed from the invented query");
    AF.note(el.gapl[0], "Gap between A and B", "log(p_A / p_B) = log 2.23 = 0.80, the same with 8 tokens and with 64, and unchanged by centring.");
    AF.note(el.dl[0], "Normalised Aitchison distance to uniform", "d̄_A(p, u) = ‖clr(p)‖ / √L: the root mean square of the centred log-weights, which is their standard deviation and also the standard deviation of the scores. The band shows it on either side of 0.", "Sec. 2 and Eq. 4 of the paper");
    AF.note(el.ax2l, "Centred log-ratio, clr", "clr(p)_i = log p_i − mean log p. Since log p_i is the score a_i minus the log of the sum, clr(p) equals the centred scores, a_i − mean a, and does not depend on the sum at all.", "Sec. 2 of the paper");
    AF.note(el.uni, "Uniform attention", "Every token gets 1/L, so every centred log-weight is 0 and the Aitchison distance to uniform is 0: no token can be told apart from another.");
    AF.note(el.T, "Inverse temperature", "The scores are multiplied by T before the softmax. Every centred log-weight is then T times larger, so the Aitchison distance grows linearly with T.", "Sec. 2 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.title, {opacity: E(0.1, 0.5)});
    el.rowl.forEach((e, k) => set(e, {opacity: E(0.3 + 0.2 * k, 0.7 + 0.2 * k)}));
    // step 2: slide to centre; step 4: stretch by T
    const c = E(4.0, 5.2), T = 1 + E(10.0, 11.2);
    const X = (k, v) => XR + S * v + c * (XC - (XR + S * mean[k])) + (T - 1) * S * (v - mean[k]) * c;
    lp.forEach((r, k) => r.forEach((v, j) => set(el.dots[k][j], {cx: X(k, v), opacity: k ? stagger(t, j, 1.0, 0.012, 0.3) : stagger(t, j, 0.4, 0.06, 0.3)})));
    set(el.ax1, {opacity: E(0.2, 0.6) * (1 - E(3.6, 3.9))});
    set(el.ax2, {opacity: E(5.4, 5.8)});
    set(el.cl, {opacity: E(5.1, 5.5)}); set(el.uni, {opacity: E(5.2, 5.6)});
    YR.forEach((y, k) => {
      const mx = X(k, mean[k]);
      set(el.mt[k], {x1: mx, x2: mx, opacity: E(1.9 + 0.2 * k, 2.2 + 0.2 * k)});
      set(el.ml[k], {x: mx, opacity: E(2.0 + 0.2 * k, 2.3 + 0.2 * k) * (1 - E(3.7, 4.0))});
      const xa = X(k, lp[k][A]), xb = X(k, lp[k][B]);
      set(el.ab[k][0], {x: xa, y: y - 9, opacity: E(2.5, 2.8)});
      set(el.ab[k][1], {x: xb, y: y - 9, opacity: E(2.6, 2.9)});
      set(el.gap[k], {d: "M" + xb + " " + (y - 22) + "V" + (y - 27) + "H" + xa + "V" + (y - 22), opacity: E(2.8, 3.1)});
      const sw = E(11.0, 11.4);
      set(el.gapl[k], {x: (xa + xb) / 2, opacity: E(2.9, 3.2) * (1 - sw)});
      set(el.gapl2[k], {x: (xa + xb) / 2, opacity: sw});
      // spread band: grows from the centre, stretches with T
      const g = E(6.8 + 0.25 * k, 7.4 + 0.25 * k), half = rms[k] * S * T * g;
      set(el.band[k], {x: XC - half, width: 2 * half, opacity: g > 0.001 ? 1 : 0});
      set(el.bandl[k], {x1: XC - half, x2: XC + half, opacity: g > 0.001 ? 1 : 0});
      set(el.dl[k], {opacity: E(7.5 + 0.25 * k, 7.9 + 0.25 * k)});
      set(el.bars[k], {opacity: E(7.5 + 0.25 * k, 7.9 + 0.25 * k)});
      set(el.tl[k], {opacity: E(11.3 + 0.2 * k, 11.7 + 0.2 * k)});
    });
    set(el.T, {opacity: E(9.6, 10.0)});
  }

  AF.run({id: "fig-clr", T: 13.4, starts: [0, 3.4, 6.6, 9.4], rest: 12.6, build, draw});
})();

// fig3.js
/* Fig. 3: the paper's three-token example. Every attention row over three tokens is a point of the triangle. p1 and p2
   lie on one level set of KL divergence to uniform but on different level sets of Aitchison distance. Level sets are
   computed in tools/gen.py from the definitions; the points are those of Fig. 1 of the paper. */
(() => {
  const {set, mk, txt, ease, rgb, stagger, caps} = AF, P = PAL;
  const X0 = 52, SIDE = 280, YB = 290, H = SIDE * Math.sqrt(3) / 2;
  const tp = p => [X0 + SIDE * (p[1] + p[2] / 2), YB - SIDE * p[2] * Math.sqrt(3) / 2];
  const cp = q => [X0 + SIDE * q[0], YB - SIDE * q[1]];
  const path = pts => pts.map((q, i) => { const c = cp(q); return (i ? "L" : "M") + c[0].toFixed(1) + " " + c[1].toFixed(1); }).join("") + "Z";
  const RED = rgb(P.RED), BLUE = rgb(P.BLUE), AMB = rgb(P.AMB);
  const PTS = [[0.02, 0.38, 0.60], [0.12, 0.14, 0.74]];
  const KL = ["0.346", "0.346"], DA = ["2.61", "1.43"];
  const CX = [420, 562], BY = 150, BS = 112;     // left edge of each small chart, its baseline, px per unit weight
  let el;

  function build(root) {
    el = {};
    // the triangle
    el.tri = mk(root, "path", {d: "M" + X0 + " " + YB + "H" + (X0 + SIDE) + "L" + (X0 + SIDE / 2) + " " + (YB - H) + "Z", fill: rgb(P.BLUE_W), stroke: "#b5b8bf", "stroke-width": 1.2, "stroke-linejoin": "round", pathLength: 1});
    el.corner = [txt(root, "token 1", {x: X0 - 2, y: YB + 17, "text-anchor": "middle", "font-size": 10.5, fill: P.MID}),
      txt(root, "token 2", {x: X0 + SIDE + 2, y: YB + 17, "text-anchor": "middle", "font-size": 10.5, fill: P.MID}),
      txt(root, "token 3", {x: X0 + SIDE / 2, y: YB - H - 9, "text-anchor": "middle", "font-size": 10.5, fill: P.MID})];
    // level sets, drawn under the points
    el.kl = mk(root, "path", {d: path(KIT.TERN.kl), fill: "none", stroke: AMB, "stroke-width": 1.8, pathLength: 1});
    el.da = [mk(root, "path", {d: path(KIT.TERN.da1), fill: "none", stroke: BLUE, "stroke-width": 1.8, pathLength: 1}),
      mk(root, "path", {d: path(KIT.TERN.da2), fill: "none", stroke: BLUE, "stroke-width": 1.8, pathLength: 1})];
    // uniform point
    const u = tp([1 / 3, 1 / 3, 1 / 3]);
    el.u = mk(root, "g");
    mk(el.u, "circle", {cx: u[0], cy: u[1], r: 3.6, fill: "#fff", stroke: P.INK, "stroke-width": 1.4});
    txt(el.u, "u, uniform", {x: u[0], y: u[1] + 17, "text-anchor": "middle", "font-size": 10.5, fill: P.INK});
    // the two rows
    el.pt = PTS.map(p => { const c = tp(p); return mk(root, "circle", {cx: c[0], cy: c[1], r: 4.4, fill: P.INK, stroke: "#fff", "stroke-width": 1.2}); });
    const c1 = tp(PTS[0]), c2 = tp(PTS[1]);
    el.pl = [KIT.formula(root, [["p", {"font-style": "italic", "font-weight": 700}], ["1", {}, "sub"]], {x: c1[0] + 9, y: c1[1] + 4, "font-size": 12.5, fill: P.INK}),
      KIT.formula(root, [["p", {"font-style": "italic", "font-weight": 700}], ["2", {}, "sub"]], {x: c2[0] - 4, y: c2[1] - 10, "text-anchor": "middle", "font-size": 12.5, fill: P.INK})];
    // right: the example, then a small bar chart for each row
    el.head = caps(root, "A NEW EXAMPLE: THREE TOKENS", 386, 30, P.INK, "start");
    el.sub = txt(root, "two attention rows from the paper", {x: 386, y: 47, "font-size": 10.5, fill: P.MID});
    el.chart = PTS.map((p, k) => {
      const g = mk(root, "g"), bars = [], vals = [];
      mk(g, "line", {x1: CX[k] - 4, x2: CX[k] + 82, y1: BY, y2: BY, stroke: "#c8c8c8"});
      p.forEach((v, i) => {
        const x = CX[k] + i * 28;
        bars.push(mk(g, "rect", {x, width: 18, rx: 2, fill: "#c9ccd3"}));
        vals.push(txt(g, v.toFixed(2), {x: x + 9, "text-anchor": "middle", "font-size": 10.5, fill: P.INK}));
        txt(g, String(i + 1), {x: x + 9, y: BY + 13, "text-anchor": "middle", "font-size": 10, fill: P.SOFT});
      });
      const lab = KIT.formula(g, [["p", {"font-style": "italic", "font-weight": 700}], [String(k + 1), {}, "sub"]], {x: CX[k] + 37, y: BY + 31, "text-anchor": "middle", "font-size": 12.5, fill: P.INK});
      return {g, bars, vals, lab};
    });
    // readings: the measure as a header with a line sample, then its value under each chart
    const head = (y, color, label) => {
      const g = mk(root, "g");
      mk(g, "line", {x1: 386, x2: 402, y1: y - 4, y2: y - 4, stroke: color, "stroke-width": 2});
      caps(g, label, 408, y, color, "start");
      return g;
    };
    el.rKL = head(198, AMB, "KL DIVERGENCE TO UNIFORM");
    el.rDA = head(246, BLUE, "AITCHISON DISTANCE TO UNIFORM");
    el.vKL = KL.map((v, k) => txt(root, v, {x: CX[k] + 37, y: 219, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: AMB}));
    el.vDA = DA.map((v, k) => txt(root, v, {x: CX[k] + 37, y: 267, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: BLUE}));
    el.same = txt(root, "same", {x: (CX[0] + CX[1]) / 2 + 37, y: 219, "text-anchor": "middle", "font-size": 10.5, fill: AMB});
    el.diff = txt(root, "different", {x: (CX[0] + CX[1]) / 2 + 37, y: 267, "text-anchor": "middle", "font-size": 10.5, fill: BLUE});

    AF.note(el.corner[2], "Corners and edges", "A corner puts all the attention on one token. A point on an edge gives one token no weight at all. Every attention row over three tokens is one point of this triangle.");
    AF.note(el.rKL, "KL divergence to uniform", "KL(p ‖ u) = Σ p_i log(L p_i). Each log term is weighted by its own p_i, so a weight of 0.02 contributes almost nothing. It equals log L minus the entropy of p.", "Sec. 2 of the paper");
    AF.note(el.rDA, "Aitchison distance to uniform", "d_A(p, u) = ‖clr(p)‖, the root of the sum of squared centred log-weights. Every log-ratio counts in full, so the ratio 0.60 / 0.02 = 30 in p₁ counts as much as any other.", "Sec. 2 of the paper");
    AF.note(el.chart[0].vals[0], "The small weight", "Token 1 gets 0.02 in p₁. Its log, −3.9, lies far below the others, which is what moves p₁ away from uniform in Aitchison distance.");
    AF.note(el.head, "Change of example", "Three tokens can be drawn exactly, so this figure leaves the query of Figs. 1 and 2 and uses the two rows of Fig. 1 of the paper.", "Fig. 1 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.tri, {"stroke-dasharray": E(0.3, 1.3) + " 1", opacity: E(0.3, 0.4)});
    el.corner.forEach((e, i) => set(e, {opacity: stagger(t, i, 1.2, 0.15, 0.35)}));
    set(el.u, {opacity: E(1.9, 2.3)});
    set(el.head, {opacity: E(0.2, 0.6)}); set(el.sub, {opacity: E(0.4, 0.8)});
    // step 2: the two rows, point and chart together
    el.chart.forEach((c, k) => {
      const a = 3.3 + 1.2 * k;
      set(el.pt[k], {opacity: E(a, a + 0.3)}); set(el.pl[k], {opacity: E(a + 0.1, a + 0.4)});
      c.bars.forEach((b, i) => { const h = PTS[k][i] * BS * stagger(t, i, a + 0.2, 0.1, 0.4); set(b, {y: BY - h, height: h}); });
      c.vals.forEach((v, i) => set(v, {y: BY - PTS[k][i] * BS - 5, opacity: stagger(t, i, a + 0.5, 0.1, 0.3)}));
      set(c.g, {opacity: E(a, a + 0.2)});
    });
    // step 3: KL
    set(el.kl, {"stroke-dasharray": E(6.2, 7.4) + " 1", opacity: E(6.2, 6.3)});
    set(el.rKL, {opacity: E(7.2, 7.5)});
    el.vKL.forEach((v, k) => set(v, {opacity: E(7.4 + 0.2 * k, 7.7 + 0.2 * k)}));
    set(el.same, {opacity: E(7.9, 8.2)});
    // step 4: Aitchison
    el.da.forEach((d, k) => set(d, {"stroke-dasharray": E(9.0 + 1.1 * k, 10.0 + 1.1 * k) + " 1", opacity: E(9.0 + 1.1 * k, 9.1 + 1.1 * k)}));
    set(el.rDA, {opacity: E(9.6, 9.9)});
    el.vDA.forEach((v, k) => set(v, {opacity: E(9.8 + 1.1 * k, 10.1 + 1.1 * k)}));
    set(el.diff, {opacity: E(11.2, 11.5)});
    // the small weight that the log-ratios count in full
    const hl = E(10.4, 10.9);
    set(el.chart[0].bars[0], {fill: rgb(AF.mix([201, 204, 211], P.BLUE, hl))});
    set(el.chart[0].vals[0], {fill: hl > 0.5 ? BLUE : P.INK, "font-weight": hl > 0.5 ? 700 : 400});
  }

  AF.run({id: "fig-kl", T: 13.4, starts: [0, 3.0, 6.0, 8.8], rest: 12.6, build, draw});
})();

// fig4.js
/* Fig. 4: the prediction of the theory for d = 128: the mean weight 1/L goes to zero while the expected normalised
   Aitchison distance (Eq. 10, band from Eq. 11) rises to a non-zero limit (Cor. 3.3). Dots: the query of Figs. 1 and 2. */
(() => {
  const {set, mk, txt, ease, rgb, stagger, caps} = AF, P = PAL;
  const PX0 = 78, PX1 = 548, PY0 = 252, PY1 = 72, LMAX = 65536;
  const lx = L => PX0 + (Math.log(L) - Math.log(2)) / (Math.log(LMAX) - Math.log(2)) * (PX1 - PX0);
  const vy = v => PY0 - v / 1.2 * (PY0 - PY1);
  const RED = rgb(P.RED), BLUE = rgb(P.BLUE);
  const C = KIT.CURVE.pts;
  const OURS = [[8, 0.9809], [64, 0.9426], [512, 1.0313], [4096, 1.0272]];
  let el;

  function build(root) {
    el = {};
    el.title = caps(root, "PREDICTION AT INITIALISATION", PX0, 28, P.INK, "start");
    el.set = txt(root, "queries and keys independent Gaussian vectors, head dimension d = 128", {x: PX0, y: 45, "font-size": 10.5, fill: P.MID});
    // axes
    el.ax = mk(root, "g");
    mk(el.ax, "line", {x1: PX0, x2: PX1, y1: PY0, y2: PY0, stroke: "#c8c8c8"});
    mk(el.ax, "line", {x1: PX0, x2: PX0, y1: PY0, y2: PY1, stroke: "#c8c8c8"});
    [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2].forEach(v => {
      mk(el.ax, "line", {x1: PX0 - 4, x2: PX0, y1: vy(v), y2: vy(v), stroke: "#c8c8c8"});
      txt(el.ax, v ? v.toFixed(1) : "0", {x: PX0 - 8, y: vy(v) + 3.6, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    });
    [2, 8, 64, 512, 4096, 32768].forEach(L => {
      mk(el.ax, "line", {x1: lx(L), x2: lx(L), y1: PY0, y2: PY0 + 4, stroke: "#c8c8c8"});
      txt(el.ax, L.toLocaleString("en-GB"), {x: lx(L), y: PY0 + 17, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    });
    el.xl = KIT.formula(el.ax, [["context length "], ["L", {"font-style": "italic"}], [", log scale"]], {x: (PX0 + PX1) / 2, y: PY0 + 36, "text-anchor": "middle", "font-size": 12, fill: P.MID});
    // band and curves
    const up = C.map(c => [lx(c[0]), vy(c[1] + c[2])]), dn = C.map(c => [lx(c[0]), vy(Math.max(0, c[1] - c[2]))]).reverse();
    el.band = mk(root, "path", {d: up.concat(dn).map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join("") + "Z", fill: rgb(P.BLUE_T)});
    el.lim = mk(root, "line", {x1: PX0, x2: PX1, y1: vy(KIT.CURVE.limit), y2: vy(KIT.CURVE.limit), stroke: BLUE, "stroke-width": 1.1, "stroke-dasharray": "5 4"});
    const inv = [];
    for (let k = 0; k <= 120; k++) { const L = 2 * Math.pow(LMAX / 2, k / 120); inv.push([lx(L), vy(1 / L)]); }
    el.inv = mk(root, "path", {d: inv.map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join(""), fill: "none", stroke: RED, "stroke-width": 2, pathLength: 1});
    el.mean = mk(root, "path", {d: C.map((c, i) => (i ? "L" : "M") + lx(c[0]).toFixed(1) + " " + vy(c[1]).toFixed(1)).join(""), fill: "none", stroke: BLUE, "stroke-width": 2.2, pathLength: 1});
    // labels at the right ends
    el.invl = KIT.formula(root, [["mean weight 1/"], ["L", {"font-style": "italic"}]], {x: PX1 + 10, y: vy(0.02) + 1, "font-size": 12, "font-weight": 700, fill: RED});
    el.meanl = KIT.formula(root, [["E[ "], ["d", {"font-style": "italic"}], ["A", {}, "sub"], [" ]", {}]], {x: PX1 + 10, y: vy(0.93) + 4, "font-size": 12.5, "font-weight": 700, fill: BLUE});
    el.bar = mk(root, "line", {x1: PX1 + 28, x2: PX1 + 35, y1: vy(0.93) - 6.5, y2: vy(0.93) - 6.5, stroke: BLUE, "stroke-width": 1.2});
    el.meanl2 = txt(root, "expected spread", {x: PX1 + 10, y: vy(0.93) + 22, "font-size": 10.5, fill: BLUE});
    el.liml = txt(root, "limit 0.998", {x: PX1 + 10, y: vy(KIT.CURVE.limit) - 10, "font-size": 10.5, "font-weight": 700, fill: BLUE});
    // our query
    el.ours = OURS.map(o => mk(root, "circle", {cx: lx(o[0]), cy: vy(o[1]), r: 4.2, fill: "#fff", stroke: P.INK, "stroke-width": 1.6}));
    el.oursl = txt(root, "our query", {x: lx(8) + 2, y: vy(0.9809) - 12, "text-anchor": "middle", "font-size": 10.5, fill: P.INK});

    AF.note(el.set, "Setting", "Queries and keys are independent vectors with distribution N(0, φ² I_d), here with φ = 1, and the scores are q·k/√d. This standard model of attention at initialisation makes the distribution of the scores exact.", "Sec. 3 of the paper");
    AF.note(el.invl, "Mean weight", "With L tokens the weights add up to one, so their average is 1/L, which goes to zero as the context grows.");
    AF.note(el.meanl2, "Expected normalised Aitchison distance", "Eq. 10 of the paper divided by √L. The band is one standard deviation either side, from the second moment in Eq. 11, which simplifies to E[d̄_A²] = cd(L − 1)/L with c = φ⁴/d.", "Eqs. 10 and 11 of the paper");
    AF.note(el.liml, "The limit", "As L → ∞, E[d̄_A] → √(2c) Γ((d+1)/2) / Γ(d/2), which is 0.998 for d = 128 and c = 1/128, and E[d̄_A²] → cd = 1. Neither goes to zero.", "Cor. 3.3 of the paper");
    AF.note(el.oursl, "Our query", "The query of Figs. 1 and 2 with 8, 64, 512 and 4096 tokens: 0.98, 0.94, 1.03 and 1.03. Each is a single draw, so it scatters within the band.", "computed from the invented query");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.title, {opacity: E(0.1, 0.5)}); set(el.set, {opacity: E(0.4, 0.8)});
    set(el.ax, {opacity: E(0.8, 1.3)});
    set(el.inv, {"stroke-dasharray": E(3.3, 4.6) + " 1", opacity: E(3.3, 3.4)});
    set(el.invl, {opacity: E(4.5, 4.9)});
    set(el.band, {opacity: E(5.8, 6.4)});
    set(el.mean, {"stroke-dasharray": E(6.0, 7.4) + " 1", opacity: E(6.0, 6.1)});
    set(el.meanl, {opacity: E(7.3, 7.7)}); set(el.bar, {opacity: E(7.3, 7.7)}); set(el.meanl2, {opacity: E(7.4, 7.8)});
    set(el.lim, {opacity: E(9.0, 9.5)}); set(el.liml, {opacity: E(9.4, 9.8)});
    el.ours.forEach((o, i) => set(o, {opacity: stagger(t, i, 10.2, 0.25, 0.35)}));
    set(el.oursl, {opacity: E(11.1, 11.5)});
  }

  AF.run({id: "fig-limit", T: 13.2, starts: [0, 3.0, 5.6, 8.8], rest: 12.4, build, draw});
})();

// fig5.js
/* Fig. 5: log p_max = log g(p) + m for the query of Fig. 1 at 8, 64, 512 and 4096 tokens, without temperature and with
   T(L) = 2 sqrt(log L). Values computed in tools/gen2.py from the invented logits. */
(() => {
  const {set, mk, txt, ease, mix, rgb, stagger, caps} = AF, P = PAL;
  const Y0 = 64, S = 10, AX = 92, XS = [156, 230, 304, 378], RX = 446, LC = -1.7;
  const vy = v => Y0 - v * S;
  const RED = rgb(P.RED), BLUE = rgb(P.BLUE), GRN = rgb(P.GRN);
  const Ls = ["8", "64", "512", "4096"], U = KIT.CASE.unscaled, Sc = KIT.CASE.scaled;
  const g0 = Ls.map(L => U[L].logg), t0 = Ls.map(L => U[L].logpmax), g1 = Ls.map(L => Sc[L].logg), t1 = Ls.map(L => Sc[L].logpmax);
  const pv0 = ["0.38", "0.096", "0.021", "0.005"], pv1 = Ls.map(L => Sc[L].pmax.toFixed(2)), Tv = Ls.map(L => Sc[L].T.toFixed(1));
  let el;

  function build(root) {
    el = {};
    el.title = caps(root, "WHY THE TOP WEIGHT FALLS", AX - 8, 28, P.INK, "start");
    // axis: natural log of a weight
    el.ax = mk(root, "g");
    mk(el.ax, "line", {x1: AX, x2: AX, y1: vy(0), y2: vy(-22), stroke: "#c8c8c8"});
    [0, -5, -10, -15, -20].forEach(v => {
      mk(el.ax, "line", {x1: AX - 4, x2: AX, y1: vy(v), y2: vy(v), stroke: "#c8c8c8"});
      txt(el.ax, v ? "−" + (-v) : "0", {x: AX - 8, y: vy(v) + 3.6, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    });
    el.axl = txt(el.ax, "log-weight", {x: AX, y: vy(0) - 14, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    // the level a top weight should not fall below
    el.lc = mk(root, "line", {x1: AX + 4, x2: XS[3] + 40, y1: vy(LC), y2: vy(LC), stroke: P.SOFT, "stroke-width": 1, "stroke-dasharray": "4 3"});
    el.lcl = KIT.formula(root, [["log "], ["C", {"font-style": "italic"}]], {x: AX - 8, y: vy(LC) + 4, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    // columns: lead m as a bar, geometric mean as a red tick, top weight as a dot
    el.col = XS.map((x, k) => ({
      bar: mk(root, "rect", {x: x - 3, width: 6, rx: 3}),
      tick: mk(root, "line", {x1: x - 13, x2: x + 13, stroke: RED, "stroke-width": 2.4, "stroke-linecap": "round"}),
      dot: mk(root, "circle", {cx: x, r: 4.6, fill: P.INK, stroke: "#fff", "stroke-width": 1.4}),
      v0: txt(root, pv0[k], {x: x + 9, "font-size": 10.5, fill: P.INK}),
      v1: txt(root, pv1[k], {x: x + 9, "font-size": 10.5, "font-weight": 700, fill: P.INK}),
      L: txt(root, Ls[k], {x, y: 302, "text-anchor": "middle", "font-size": 12, fill: P.INK}),
      T: txt(root, Tv[k], {x, y: 320, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: GRN})
    }));
    el.Lh = KIT.formula(root, [["L", {"font-style": "italic"}], [" ="]], {x: XS[0] - 32, y: 302, "text-anchor": "end", "font-size": 12, fill: P.INK});
    el.Th = KIT.formula(root, [["T", {"font-style": "italic"}], [" ="]], {x: XS[0] - 32, y: 320, "text-anchor": "end", "font-size": 12, "font-weight": 700, fill: GRN});
    // the argument, line by line, with a key to the marks
    const line = (y, parts, color, w, x) => KIT.formula(root, parts, {x: x || RX, y, "font-size": 12, fill: color, "font-weight": w || 400});
    const it = s => [s, {"font-style": "italic"}];
    el.key = mk(root, "g");
    mk(el.key, "circle", {cx: RX + 5, cy: 96, r: 4.2, fill: P.INK});
    mk(el.key, "line", {x1: RX - 2, x2: RX + 12, y1: 115, y2: 115, stroke: RED, "stroke-width": 2.4, "stroke-linecap": "round"});
    mk(el.key, "rect", {x: RX + 2, y: 127, width: 6, height: 14, rx: 3, fill: BLUE});
    el.r = [
      line(76, [["log "], it("p"), ["max", {}, "sub"], [" = log "], it("g"), ["(", {}], it("p"), [") + "], it("m")], P.INK, 700),
      line(100, [["top weight"]], P.INK, 400, RX + 20),
      line(119, [["geometric mean"]], RED, 400, RX + 20),
      line(138, [["lead "], it("m"), [" = max clr("], it("p"), [")"]], BLUE, 400, RX + 20),
      line(166, [["log "], it("g"), ["("], it("p"), [") ≤ −log "], it("L")], RED),
      line(185, [it("m"), [" grows only like √log "], it("L")], BLUE),
      line(213, [["temperature "], it("T"), ["("], it("L"), [") = 2√log "], it("L")], GRN),
      line(232, [["makes "], it("m"), [" grow like log "], it("L")], GRN),
      line(260, [["to keep log "], it("p"), ["max", {}, "sub"], [" ≥ log "], it("C"), [":"]], P.INK, 700),
      line(280, [it("T"), ["("], it("L"), [") ≥ (log "], it("C"), [" + log "], it("L"), [") / ("], it("C"), ["1", {}, "sub"], [" √log "], it("L"), [")"]], P.INK),
      line(300, [it("T"), ["("], it("L"), [") = Ω(√log "], it("L"), [")"]], P.INK, 700)
    ];

    AF.note(el.r[0], "Split of the top log-weight", "m = max_i clr(p)_i is how far the top log-weight stands above the mean log-weight, and the mean log-weight is the log of the geometric mean g(p). The two add up to log p_max.", "Appendix A.5 of the paper");
    AF.note(el.r[4], "The geometric mean", "The geometric mean of the weights is at most their arithmetic mean, which is 1/L. So log g(p) ≤ −log L, whatever the scores are.", "Appendix A.5 of the paper");
    AF.note(el.r[5], "The lead m", "m is the radius of clr(p), of order T(L)·√L, times the largest coordinate of a random direction, of order √(log L / L). Without temperature that gives √log L: the top of L random scores stands about √(2 log L) standard deviations above their mean.", "Eq. 18 and Appendix A.5 of the paper");
    AF.note(el.lcl, "A fixed level", "Any constant C between 0 and 1. Drawn here at C = 0.18, for illustration.");
    AF.note(el.r[9], "The bound", "Combining E[log p_max] ≤ T(L)·C₁·√log L − log L with E[log p_max] ≥ log C and solving for T(L). C₁ is a positive constant. The condition is necessary, not sufficient.", "Eqs. 19 to 21 and Prop. 4.1 of the paper");
    AF.note(el.Th, "Inverse temperature", "T(L) = 2√log L: 2.9, 4.1, 5.0 and 5.8 at these lengths. The factor 2 is the one the paper uses in its simulation (Fig. 6).", "Fig. 10 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.title, {opacity: E(0.1, 0.5)});
    set(el.ax, {opacity: E(0.2, 0.6)});
    const on = [0.8, 3.9, 4.6, 5.3];                    // when each column appears
    el.col.forEach((c, k) => {
      const a = on[k], s = stagger(t, k, 7.9, 0.55, 1.1);  // s: temperature applied to this column
      const g = mix([g0[k]], [g1[k]], s)[0], top = mix([t0[k]], [t1[k]], s)[0];
      const grow = E(a + 0.3, a + 0.8);
      const yt = vy(g) + (vy(top) - vy(g)) * grow;
      set(c.tick, {y1: vy(g), y2: vy(g), opacity: E(a, a + 0.3)});
      set(c.bar, {y: Math.min(yt, vy(g)), height: Math.abs(vy(g) - yt), fill: rgb(mix(P.BLUE, P.GRN, s)), opacity: grow > 0.001 ? 1 : 0});
      set(c.dot, {cy: yt, opacity: E(a + 0.7, a + 0.9)});
      set(c.v0, {y: yt + 4, opacity: E(a + 0.8, a + 1.1) * (1 - E(7.9 + 0.55 * k, 8.2 + 0.55 * k))});
      set(c.v1, {y: yt + 4, opacity: E(8.8 + 0.55 * k, 9.1 + 0.55 * k)});
      set(c.L, {opacity: E(a, a + 0.3)});
      set(c.T, {opacity: E(7.6 + 0.55 * k, 7.9 + 0.55 * k)});
    });
    set(el.Lh, {opacity: E(0.8, 1.1)}); set(el.Th, {opacity: E(7.6, 7.9)});
    set(el.key, {opacity: E(1.2, 1.6)});
    set(el.lc, {opacity: E(6.1, 6.5)}); set(el.lcl, {opacity: E(6.2, 6.6)});
    const at = [0.9, 1.3, 1.5, 1.7, 6.4, 6.8, 10.3, 10.6, 11.8, 12.2, 12.7];
    el.r.forEach((r, i) => set(r, {opacity: E(at[i], at[i] + 0.35)}));
  }

  AF.run({id: "fig-temp", T: 14.6, starts: [0, 3.6, 7.5, 11.5], rest: 13.8, build, draw});
})();

// fig7.js
/* Fig. 7: Fig. 3 of the paper, unchanged, with a light that moves between its panels, two outlines and labels beside it.
   Picture: 722 x 475 px, drawn at x 20, y 22, 460 wide (scale 0.63712). Panel frames measured on the picture:
   top x 58-716 y 4-163; bottom-left x 58-364 y 202-440; bottom-right x 410-716 y 202-440; dashed line at iteration
   15,000: x 164 (bottom-left), 515 (bottom-right), 285 (top). */
(() => {
  const {set, mk, ease, rgb, caps} = AF, P = PAL;
  const S = 460 / 722, X = px => 20 + px * S, Y = py => 22 + py * S;
  const R = (x0, y0, x1, y1) => [X(x0), Y(y0), X(x1) - X(x0), Y(y1) - Y(y0)];
  const TOP = R(0, 0, 722, 198), BL = R(0, 198, 372, 475), BR = R(372, 198, 722, 475), BOT = R(0, 198, 722, 475);
  const BLUE = rgb(P.BLUE), AMB = rgb(P.AMB);
  const LX = 498;
  let el;

  function build(root, svg) {
    el = {};
    el.spot = KIT.spot(root, 680, 345);
    // outlines for the last step: where the Aitchison distance keeps rising, and where KL sits at 1
    const oa = R(167, 203, 362, 332), ok = R(518, 204, 714, 240);
    el.oa = mk(root, "rect", {x: oa[0], y: oa[1], width: oa[2], height: oa[3], rx: 4, fill: "none", stroke: BLUE, "stroke-width": 1.8});
    el.ok = mk(root, "rect", {x: ok[0], y: ok[1], width: ok[2], height: ok[3], rx: 4, fill: "none", stroke: AMB, "stroke-width": 1.8});
    // labels beside the picture
    const it = s => [s, {"font-style": "italic"}];
    const block = (y, head, color, rows) => {
      const g = mk(root, "g");
      caps(g, head, LX, y, color, "start");
      KIT.lines(g, LX, y + 18, rows, {"font-size": 12, fill: P.INK});
      return g;
    };
    el.b = [
      block(46, "TRAINING LOSS", P.INK, [[["log "], it("L"), [" and (log "], it("L"), [")² end"]], "with higher loss"]),
      block(124, "AITCHISON DISTANCE", BLUE, ["ordered like the scalings;", "row 2048 above row 8"]),
      block(202, "KL TO UNIFORM", AMB, [[["log "], it("L"), [" and (log "], it("L"), [")² reach 1"]], "by 15,000 iterations"]),
      block(280, "AFTER 15,000", P.INK, [[["Aitchison", {fill: BLUE, "font-weight": 700}], [" keeps rising:"]], "the small weights still shrink"])
    ];
    // notes on the picture and on the labels
    KIT.hot(root, X(556), Y(32), X(712) - X(556), Y(150) - Y(32), "Inverse temperatures", "T(L) = β·1 (blue), β·√log L (orange), β·log L (green) and β·(log L)² (red). β = ReLU(β_raw) is learned in each layer and starts at 1.", "Sec. 5 and Appendix B.2.1 of the paper");
    KIT.hot(root, X(4), Y(292), X(24) - X(4), Y(352) - Y(292), "Normalised Aitchison distance", "Distance to uniform of one row of the attention matrix, divided by √L, on a log scale. It is computed from the centred scores, so no log of a tiny weight is needed.", "Sec. 5 and Appendix B.2 of the paper");
    KIT.hot(root, X(370), Y(288), X(388) - X(370), Y(354) - Y(288), "Normalised KL divergence", "KL(p ‖ u) / log L: 0 for uniform attention and 1 when one token holds all the weight.", "Sec. 5 of the paper");
    AF.note(el.b[1], "Rows 8 and 2048", "Row i of the causal attention matrix is the query at position i, which sees i tokens. Lines are means over the 16 layers; bands are one standard deviation across layers.", "Sec. 5 of the paper");
    AF.note(el.b[3], "Why KL stops moving", "KL weighs each log-weight by the weight itself. Once one token holds nearly all the weight, KL is close to 1 and barely changes, while the Aitchison distance still records how far the small weights fall.", "Sec. 5 of the paper");
    AF.note(el.b[0], "Pythia-1B", "Four Pythia-1B models pretrained on RedPajama-Data-1T-Sample, 45,595 iterations of AdamW, learning rate 6 × 10⁻⁴, batch 120. They differ only in T(L).", "Table 1 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    const m1 = E(3.2, 4.0), m2 = E(6.2, 7.0), m3 = E(9.2, 10.0);
    const r = TOP.map((v, i) => v + (BL[i] - v) * m1 + (BR[i] - BL[i]) * m2 + (BOT[i] - BR[i]) * m3);
    el.spot(r, E(0.4, 0.9));
    const at = [1.2, 4.1, 7.1, 10.8];
    el.b.forEach((b, i) => set(b, {opacity: E(at[i], at[i] + 0.5)}));
    set(el.oa, {opacity: E(10.0, 10.4)});
    set(el.ok, {opacity: E(10.3, 10.7)});
  }

  AF.run({id: "fig-train", T: 13.0, starts: [0, 3.0, 6.0, 9.0], rest: 12.2, build, draw});
})();

// fig8.js
/* Fig. 8: Fig. 5 of the paper, unchanged, with a light that moves over Layer 6 row by row and then to Layer 12, and
   labels beside it. Picture: 723 x 485 px, drawn at x 20, y 20, 460 wide (scale 0.63624). Panel frames measured on
   the picture: Layer 6 x 38-360, Layer 12 x 389-711; rows y 15-144 (log-weights), 171-300 (entropy weighted),
   327-456 (differences). */
(() => {
  const {set, mk, ease, rgb, caps} = AF, P = PAL;
  const S = 460 / 723, X = px => 20 + px * S, Y = py => 20 + py * S;
  const R = (x0, y0, x1, y1) => [X(x0), Y(y0), X(x1) - X(x0), Y(y1) - Y(y0)];
  const L6A = R(0, 0, 370, 162), L6B = R(0, 162, 370, 320), L6C = R(0, 320, 370, 485), L12 = R(370, 0, 723, 485);
  const BLUE = rgb(P.BLUE), AMB = rgb(P.AMB);
  const LX = 498;
  let el;

  function build(root) {
    el = {};
    el.spot = KIT.spot(root, 680, 350);
    const it = s => [s, {"font-style": "italic"}];
    const block = (y, head, color, rows) => {
      const g = mk(root, "g");
      caps(g, head, LX, y, color, "start");
      KIT.lines(g, LX, y + 18, rows, {"font-size": 12, fill: P.INK});
      return g;
    };
    el.b = [
      block(40, "LAYER 6: LOG-WEIGHTS", P.INK, ["LongLLaMA has more tiny", "and more moderate weights:", "more focused attention"]),
      block(130, "WEIGHTED BY ENTROPY", P.INK, ["only the large weights", "still show; the tiny ones", "hardly count"]),
      block(218, "LAYER 6: DIFFERENCE", P.INK, ["LongLLaMA − OpenLLaMA", [["Aitchison", {fill: BLUE, "font-weight": 700}], [" rises: less uniform"]], [["KL", {fill: AMB, "font-weight": 700}], [" dips: more uniform"]], "the two disagree"]),
      block(316, "LAYER 12", P.INK, ["both rise"])
    ];
    KIT.hot(root, X(560), Y(18), X(711) - X(560), Y(60) - Y(18), "The two models", "OpenLLaMA-3B (blue) is the base model. LongLLaMA-3B (orange) extends it to long contexts: in Layers 6, 12 and 18 each query also attends to the best-matching keys from a memory.", "Sec. 5 of the paper");
    KIT.hot(root, X(4), Y(32), X(24) - X(4), Y(139) - Y(32), "Context length", "Each ridge is a histogram of log p_i over the attention rows with this many tokens, pooled over the heads of the layer, for 10 random 512-token prompts.", "Appendix B.2.3 of the paper");
    KIT.hot(root, X(144), Y(304), X(256) - X(144), Y(317) - Y(304), "Entropy weighted", "Each log p_i is counted with weight −p_i log p_i, its share of the entropy. A weight of e⁻¹⁰ then counts about 0.0005, one of e⁻² about 0.27.", "Sec. 5 of the paper");
    KIT.hot(root, X(6), Y(330), X(24) - X(6), Y(470) - Y(330), "Difference", "LongLLaMA-3B minus OpenLLaMA-3B: normalised Aitchison distance (blue) and normalised KL divergence (orange) to uniform, against context length. Averages over heads and the 10 prompts; bands are standard errors.", "Sec. 5 of the paper");
    AF.note(el.b[3], "Layer 12", "Here too many small weights shrink, and both measures rise. In the entropy-weighted plot those small weights barely count. Appendix B.4 adds Layer 18 and a second pair of models, Llama-2-7B and Llama-2-7B-32k.", "Appendix B.4 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    const m1 = E(3.4, 4.2), m2 = E(6.6, 7.4), m3 = E(10.2, 11.0);
    const r = L6A.map((v, i) => v + (L6B[i] - v) * m1 + (L6C[i] - L6B[i]) * m2 + (L12[i] - L6C[i]) * m3);
    el.spot(r, E(0.4, 0.9));
    const at = [1.2, 4.3, 7.5, 11.1];
    el.b.forEach((b, i) => set(b, {opacity: E(at[i], at[i] + 0.5)}));
  }

  AF.run({id: "fig-infer", T: 13.6, starts: [0, 3.2, 6.4, 10.0], rest: 12.8, build, draw});
})();

// fig10.js
/* Fig. 10 (expert part): the zero-sum space H for four tokens, drawn in three dimensions. Uniform attention is the
   origin; the four token directions point to the corners of a tetrahedron; random rows of Gaussian scores give a
   spherically symmetric cloud of clr vectors; the first four tokens of our query give one vector of length 1.63;
   temperature T = 2 doubles every length and keeps every direction. Data from tools/gen2.py (kit-data.js). */
(() => {
  const {set, mk, txt, ease, mix, rgb, stagger, caps} = AF, P = PAL;
  const SC = 26, RAY = 4.6, CX = 280, CY = 170, RX = 476;
  const S = KIT.space(CX, CY);
  const H = KIT.H4, BLUE = rgb(P.BLUE), GRN = rgb(P.GRN);
  const unit = v => { const n = Math.hypot(...v); return v.map(c => c / n); };
  const sc = (v, k) => v.map(c => c * k * SC);
  const RAD = Math.hypot(...H.hi);
  const CLOUD = H.cloud.filter(c => Math.hypot(...c) < 2.0);       // keep the doubled cloud inside the stage
  let el;

  function build(root, svg) {
    el = {};
    S.drag(svg, 0.3, 0.2);
    el.ball = S.ball(root, RAD * SC);
    el.rays = mk(root, "g");
    el.ray = H.axes.map(a => mk(el.rays, "line", {stroke: "#9da1aa", "stroke-width": 1.3, "stroke-linecap": "round"}));
    el.cloud = mk(root, "g");
    el.dots = CLOUD.map(() => mk(el.cloud, "circle", {r: 2.8, fill: "#a9adb6"}));
    el.o = mk(root, "circle", {r: 3.6, fill: "#fff", stroke: P.INK, "stroke-width": 1.4});
    el.ol = txt(root, "u, uniform", {"font-size": 10.5, fill: P.INK, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"});
    el.seg = mk(root, "line", {"stroke-width": 2.4, "stroke-linecap": "round"});
    el.pt = mk(root, "circle", {r: 4.8, fill: P.INK, stroke: "#fff", "stroke-width": 1.4});
    el.ptl = txt(root, "our query", {"font-size": 10.5, "font-weight": 700, fill: P.INK, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"});
    el.tip = H.axes.map((a, i) => txt(root, "token " + (i + 1), {"text-anchor": "middle", "font-size": 11, fill: P.MID, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"}));
    el.len1 = txt(root, "length 1.63", {"font-size": 11, "font-weight": 700, fill: BLUE, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"});
    el.len2 = txt(root, "length 3.26", {"font-size": 11, "font-weight": 700, fill: GRN, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "stroke-linejoin": "round"});
    // the reading, on the right
    el.head = caps(root, "ZERO-SUM SPACE H", RX, 40, P.INK, "start");
    const it = s => [s, {"font-style": "italic"}];
    el.r = [
      KIT.lines(root, RX, 64, ["origin: uniform attention"], {"font-size": 12, fill: P.INK}),
      KIT.lines(root, RX, 86, ["random rows: no direction", "is preferred"], {"font-size": 12, fill: P.INK}),
      KIT.lines(root, RX, 128, [[["length: "], ["Aitchison distance", {"font-weight": 700}]]], {"font-size": 12, fill: BLUE}),
      KIT.lines(root, RX, 148, ["direction: which token leads"], {"font-size": 12, fill: P.INK}),
      KIT.lines(root, RX, 178, [[it("T"), [" = 2: every length doubles,"]], "every direction stays"], {"font-size": 12, fill: GRN})
    ];
    AF.note(el.head, "Zero-sum space H", "clr(p) has coordinates that add up to zero, so for four tokens it lies in a three-dimensional subspace of R⁴. The axes here are an orthonormal basis of that subspace; the four token directions e_i − ¼·1 point to the corners of a regular tetrahedron.", "Sec. 2 and Appendix A.1 of the paper");
    AF.note(el.r[1], "Spherical symmetry", "With independent Gaussian queries and keys, the density of clr(p) on H depends only on its length (Eq. 7 of the paper). Length and direction are then independent, and the direction is uniform on the sphere.", "Appendix A.1 and A.5 of the paper");
    AF.note(el.ptl, "Our query, first four tokens", "Scores −0.14, 1.32, 1.28 and 2.12; centred, −1.29, 0.17, 0.14 and 0.98. The vector has length 1.63, and its largest coordinate, the lead m, belongs to token 4, the token A of Fig. 1.", "computed from the invented query");
    AF.note(el.r[3], "The lead", "The largest coordinate m = max_i clr(p)_i equals the length times the largest coordinate of the unit direction. The proof bounds the two factors separately.", "Appendix A.5 of the paper");
  }

  function draw(t, life = 0) {
    const E = (a, b) => ease((t - a) / (b - a));
    S.view(2.99 + 0.07 * Math.sin(0.8 * life), 0.18 + 0.03 * Math.sin(0.55 * life));
    const k = 1 + E(10.3, 11.5);                         // temperature: every vector scaled by k
    const o = S.pt([0, 0, 0]);
    set(el.o, {cx: o[0], cy: o[1], opacity: E(0.3, 0.6)});
    set(el.ol, {x: o[0] - 10, y: o[1] + 4, "text-anchor": "end", opacity: E(0.4, 0.8)});
    // token directions, farther ones lighter
    H.axes.forEach((a, i) => {
      const tip = S.pt(sc(unit(a), RAY)), u = stagger(t, i, 0.7, 0.25, 0.7);
      const lead = i === 3 ? E(8.6, 9.0) : 0;
      set(el.ray[i], {x1: o[0], y1: o[1], x2: o[0] + (tip[0] - o[0]) * u, y2: o[1] + (tip[1] - o[1]) * u,
        opacity: u > 0.001 ? 0.55 + 0.45 * Math.max(0, Math.min(1, (tip[2] + 120) / 240)) : 0,
        stroke: lead ? rgb(mix([157, 161, 170], [33, 33, 33], lead)) : "#9da1aa", "stroke-width": 1.3 + 0.8 * lead});
      const dx = tip[0] - o[0], dy = tip[1] - o[1], n = Math.hypot(dx, dy) || 1;
      set(el.tip[i], {x: tip[0] + 26 * dx / n, y: tip[1] + 18 * dy / n + 4, opacity: stagger(t, i, 1.0, 0.25, 0.35),
        "font-weight": lead > 0.5 ? 700 : 400, fill: lead > 0.5 ? P.INK : P.MID});
    });
    // the cloud of random rows
    const dim = 1 - 0.6 * E(6.8, 7.3);
    const items = CLOUD.map((c, i) => {
      const q = S.pt(sc(c, k)), near = Math.max(0, Math.min(1, (q[2] + 80) / 160));
      set(el.dots[i], {cx: q[0], cy: q[1], opacity: stagger(t, i, 3.8, 0.03, 0.3) * dim * (0.45 + 0.55 * near)});
      return [el.dots[i], q[2]];
    });
    S.stack(el.cloud, items);
    // the sphere of our query's radius
    set(el.ball, {r: RAD * SC * k, opacity: 0.85 * E(7.2, 7.7)});
    // our query: point, radius, labels
    const p = S.pt(sc(H.hi, k));
    set(el.pt, {cx: p[0], cy: p[1], opacity: E(6.8, 7.1)});
    set(el.ptl, {x: p[0] - 9, y: p[1] + 17, "text-anchor": "end", opacity: E(7.0, 7.3)});
    const g = E(7.6, 8.2);
    set(el.seg, {x1: o[0], y1: o[1], x2: o[0] + (p[0] - o[0]) * g, y2: o[1] + (p[1] - o[1]) * g, opacity: g > 0.001 ? 1 : 0,
      stroke: rgb(mix(P.BLUE, P.GRN, E(10.3, 11.5)))});
    const mx = (o[0] + p[0]) / 2, my = (o[1] + p[1]) / 2;
    set(el.len1, {x: mx - 9, y: my + 15, "text-anchor": "end", opacity: E(8.1, 8.5) * (1 - E(10.3, 10.6))});
    set(el.len2, {x: mx - 9, y: my + 15, "text-anchor": "end", opacity: E(11.3, 11.7)});
    // the reading
    set(el.head, {opacity: E(0.2, 0.6)});
    const at = [2.4, 5.6, 8.9, 9.2, 11.8];
    el.r.forEach((r, i) => set(r, {opacity: E(at[i], at[i] + 0.4)}));
  }

  AF.run({id: "fig-sphere", T: 14.0, starts: [0, 3.6, 6.6, 10.0], rest: 13.2, idle: true, build, draw});
})();
