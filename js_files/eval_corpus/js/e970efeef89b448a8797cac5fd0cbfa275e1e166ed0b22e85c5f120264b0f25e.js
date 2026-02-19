
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    get a() {
FuzzerInjectionPoint(5);
        let e = f0();
FuzzerInjectionPoint(6);
        return e;
FuzzerInjectionPoint(7);
    }

    static [f0] = f0;

    constructor() {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        let v9 = ++f0;
FuzzerInjectionPoint(12);
        f0 >> 2.0;
FuzzerInjectionPoint(13);
        v9--;
FuzzerInjectionPoint(14);
        2.0 | this;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1();
FuzzerInjectionPoint(18);
new C1();
FuzzerInjectionPoint(19);
new C1();
FuzzerInjectionPoint(20);
const v16 = [9,9,1636309795,-1962222659,33630,-1073741824,14,-57331];
FuzzerInjectionPoint(21);
const v17 = [-1073741824,3,-536870912,38037,9007199254740992,-796913329];
FuzzerInjectionPoint(22);
const v18 = [11,-44996,536870887,-816359990,128,1290417326,-9223372036854775807,1073741823,-223120507];
FuzzerInjectionPoint(23);
function f19(a20, a21) {
FuzzerInjectionPoint(24);
    const v30 = {

        h: v17,

        __proto__: a21,

        [C1](a23, a24, a25, a26) {
FuzzerInjectionPoint(28);
            try { new f0(...v18, ...a25, a24, ...v16, ...a25, ...v18); } catch (e) {}
FuzzerInjectionPoint(29);
            try {
FuzzerInjectionPoint(30);
                a24.every(v17, C1, a24, v17);
FuzzerInjectionPoint(31);
            } catch(e29) {
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            return v18;
FuzzerInjectionPoint(34);
        },

        7: a20,

    };
FuzzerInjectionPoint(37);
    return v30;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f19(v18, v16);
FuzzerInjectionPoint(40);
function f33(a34, a35, a36) {
FuzzerInjectionPoint(41);
    class C38 {

        static [512] = 16;

    }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f19(v16, v18);
FuzzerInjectionPoint(46);
f19(v17, v18);
FuzzerInjectionPoint(47);
new Uint8ClampedArray(735);
FuzzerInjectionPoint(48);
let v44 = 12;
FuzzerInjectionPoint(49);
new Float64Array(v44);
FuzzerInjectionPoint(50);
0 % 0;
FuzzerInjectionPoint(51);
const v50 = new Int8Array(0);
FuzzerInjectionPoint(52);
try { v50.entries(); } catch (e) {}
FuzzerInjectionPoint(53);
([5,-5,0,512,1,-1422707426])[4];
FuzzerInjectionPoint(54);
([2078050060,-2141356278,9,13,-484384164,-40969])[3];
FuzzerInjectionPoint(55);
[9,26274,8];
FuzzerInjectionPoint(56);
const v60 = new Int16Array(7);
FuzzerInjectionPoint(57);
try { v60.reduce(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(58);
const v64 = new BigInt64Array(9);
FuzzerInjectionPoint(59);
const v67 = new Float32Array(2610);
FuzzerInjectionPoint(60);
function f68(a69, a70, a71) {
FuzzerInjectionPoint(61);
    a69++;
FuzzerInjectionPoint(62);
    a70 & a70;
FuzzerInjectionPoint(63);
    let v74 = a70 >> a70;
FuzzerInjectionPoint(64);
    v74--;
FuzzerInjectionPoint(65);
    a71 >>> a71;
FuzzerInjectionPoint(66);
    const v87 = {

        [-2]: v64,

        [a71](a78, a79, a80, a81) {
FuzzerInjectionPoint(69);
            v67[0] = a78;
FuzzerInjectionPoint(70);
            [0.41897850569329753,-2.2250738585072014e-308,0.9199579711645458,-2.220446049250313e-16];
FuzzerInjectionPoint(71);
            const v83 = [-2.2873815633194923,-5.390292820264504e+307];
FuzzerInjectionPoint(72);
            [-4.0];
FuzzerInjectionPoint(73);
            [a70];
FuzzerInjectionPoint(74);
            let v86;
FuzzerInjectionPoint(75);
            try { v86 = a71(a80, v67, v83, Int16Array, a70); } catch (e) {}
FuzzerInjectionPoint(76);
            return v86;
FuzzerInjectionPoint(77);
        },

        b: a69,

        h: a70,

    };
FuzzerInjectionPoint(81);
    return v87;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
const v89 = f68(9, 9, 9).b;
FuzzerInjectionPoint(84);
v89 !== v89;
FuzzerInjectionPoint(85);
f68(9, 2610, v64);
FuzzerInjectionPoint(86);
const v92 = f68(2610, 9, 7);
FuzzerInjectionPoint(87);
v92[7] = v92;
FuzzerInjectionPoint(88);
WeakMap.name = WeakMap;
FuzzerInjectionPoint(89);
const v95 = new WeakMap();
FuzzerInjectionPoint(90);
v95.length = -2147483648n;
FuzzerInjectionPoint(91);
const v96 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(92);
const v99 = 1985 - 1985;
FuzzerInjectionPoint(93);
v99 >>> v99;
FuzzerInjectionPoint(94);
const v106 = {

    get a() {
FuzzerInjectionPoint(96);
        try {
FuzzerInjectionPoint(97);
            super.asIntN();
FuzzerInjectionPoint(98);
        } catch(e104) {
FuzzerInjectionPoint(99);
            e104.stack;
FuzzerInjectionPoint(100);
        }
FuzzerInjectionPoint(101);
        return this;
FuzzerInjectionPoint(102);
    },

};
FuzzerInjectionPoint(104);
try { Uint16Array(Uint16Array, Int8Array, Int16Array); } catch (e) {}
FuzzerInjectionPoint(105);
const v108 = new Uint16Array(1985);
FuzzerInjectionPoint(106);
-v108[1317];
FuzzerInjectionPoint(107);
v108.constructor;
FuzzerInjectionPoint(108);
let v112 = 2;
FuzzerInjectionPoint(109);
v112--;
FuzzerInjectionPoint(110);
const v115 = new Float64Array(v112);
FuzzerInjectionPoint(111);
const v116 = v115.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(112);
v116 >>> v116;
FuzzerInjectionPoint(113);
v116 / v116;
FuzzerInjectionPoint(114);
const v119 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(115);
const v121 = [-1000000.0];
FuzzerInjectionPoint(116);
v44++;
FuzzerInjectionPoint(117);
Array();
FuzzerInjectionPoint(118);
const v125 = BigInt64Array ?? BigInt64Array;
FuzzerInjectionPoint(119);
const v126 = v125 ?? v125;
FuzzerInjectionPoint(120);
const v127 = v126 ?? v126;
FuzzerInjectionPoint(121);
v127 ?? v127;
FuzzerInjectionPoint(122);
try { v121.reduceRight(v121); } catch (e) {}
FuzzerInjectionPoint(123);
const v130 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(124);
try { v130.every(v96); } catch (e) {}
FuzzerInjectionPoint(125);
let v132;
FuzzerInjectionPoint(126);
try { v132 = v130.splice(v130, v116); } catch (e) {}
FuzzerInjectionPoint(127);
v132[1];
FuzzerInjectionPoint(128);
try { v132.includes(1985); } catch (e) {}
FuzzerInjectionPoint(129);
function f135(a136, a137, a138) {
FuzzerInjectionPoint(130);
    a138 >> a138;
FuzzerInjectionPoint(131);
    a136[2];
FuzzerInjectionPoint(132);
    a138 - a138;
FuzzerInjectionPoint(133);
    a138 >> a138;
FuzzerInjectionPoint(134);
    const v143 = a138++;
FuzzerInjectionPoint(135);
    v143 >> v143;
FuzzerInjectionPoint(136);
    v143 >>> v143;
FuzzerInjectionPoint(137);
    const v146 = {

        h: v121,

        ...v119,

        [9]: 1985,

        c: a138,

        2: a138,

        b: v130,

        ...v121,

        e: -4,

    };
FuzzerInjectionPoint(147);
    -(-63379n);
FuzzerInjectionPoint(148);
    new BigUint64Array();
FuzzerInjectionPoint(149);
    const v156 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(150);
    0 != 0;
FuzzerInjectionPoint(151);
    class C159 {

        constructor(a161, a162) {
FuzzerInjectionPoint(153);
            a161[1] = a161;
FuzzerInjectionPoint(154);
            for (let v163 = 0; v163 < 73; v163++) {
FuzzerInjectionPoint(155);
                v163 | v163;
FuzzerInjectionPoint(156);
                super.h = 0;
FuzzerInjectionPoint(157);
            }
FuzzerInjectionPoint(158);
            const v167 = ("")?.trim;
FuzzerInjectionPoint(159);
            try { new v167(); } catch (e) {}
FuzzerInjectionPoint(160);
            const v170 = eval(4294967297n);
FuzzerInjectionPoint(161);
            v170 * v170;
FuzzerInjectionPoint(162);
        }

    }
FuzzerInjectionPoint(164);
    C159.name;
FuzzerInjectionPoint(165);
    new C159(v156, 5);
FuzzerInjectionPoint(166);
    let v174 = v146[1];
FuzzerInjectionPoint(167);
    v174--;
FuzzerInjectionPoint(168);
    return -4;
FuzzerInjectionPoint(169);
}
FuzzerInjectionPoint(170);
class C176 {

}
FuzzerInjectionPoint(172);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(173);
function F182(a184, a185, a186) {
FuzzerInjectionPoint(174);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(175);
}
FuzzerInjectionPoint(176);
function f187() {
FuzzerInjectionPoint(177);
    function f188() {
FuzzerInjectionPoint(178);
        ("async").trimEnd;
FuzzerInjectionPoint(179);
        class C193 {

            constructor(a195, a196) {
FuzzerInjectionPoint(181);
            }

            p(a198) {
FuzzerInjectionPoint(183);
            }

        }
FuzzerInjectionPoint(185);
        [536870912,4];
FuzzerInjectionPoint(186);
        function f201(a202, a203) {
FuzzerInjectionPoint(187);
            const v225 = {

                set e(a205) {
FuzzerInjectionPoint(189);
                    let v206 = 0;
FuzzerInjectionPoint(190);
                    while ((() => {
FuzzerInjectionPoint(191);
                            function F208(a210, a211) {
FuzzerInjectionPoint(192);
                                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(193);
                            }
FuzzerInjectionPoint(194);
                            return v206 < 4;
FuzzerInjectionPoint(195);
                        })()) {
FuzzerInjectionPoint(196);
                        const v214 = Array();
FuzzerInjectionPoint(197);
                        let v215;
FuzzerInjectionPoint(198);
                        try { v215 = v214.findLast(a205, v214); } catch (e) {}
FuzzerInjectionPoint(199);
                        super.e = v215;
FuzzerInjectionPoint(200);
                        function F217(a219, a220) {
FuzzerInjectionPoint(201);
                            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(202);
                            function f221() {
FuzzerInjectionPoint(203);
                            }
FuzzerInjectionPoint(204);
                        }
FuzzerInjectionPoint(205);
                        const v222 = {};
FuzzerInjectionPoint(206);
                        a205?.h;
FuzzerInjectionPoint(207);
                        v206++;
FuzzerInjectionPoint(208);
                    }
FuzzerInjectionPoint(209);
                },

            };
FuzzerInjectionPoint(211);
        }
FuzzerInjectionPoint(212);
    }
FuzzerInjectionPoint(213);
    const v226 = {};
FuzzerInjectionPoint(214);
    let v227 = 0;
FuzzerInjectionPoint(215);
    ~v227;
FuzzerInjectionPoint(216);
    do {
FuzzerInjectionPoint(217);
        v227++;
FuzzerInjectionPoint(218);
    } while (v227 < 5)
FuzzerInjectionPoint(219);
}
FuzzerInjectionPoint(220);
f187();