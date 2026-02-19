
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C6 {

    4;

    o(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
        let {"a":v12,"c":v13,"e":v14,...v15} = this;
FuzzerInjectionPoint(5);
        let v17;
FuzzerInjectionPoint(6);
        try { v17 = v15["m"](a9); } catch (e) {}
FuzzerInjectionPoint(7);
        super[v17];
FuzzerInjectionPoint(8);
        const t7 = {};
FuzzerInjectionPoint(9);
        t7.g = -2n;
FuzzerInjectionPoint(10);
        const v20 = {};
FuzzerInjectionPoint(11);
        v20.g = -2n;
FuzzerInjectionPoint(12);
        v20.d = a10;
FuzzerInjectionPoint(13);
        const v21 = {};
FuzzerInjectionPoint(14);
        v21.g = -2n;
FuzzerInjectionPoint(15);
        v21.d = a10;
FuzzerInjectionPoint(16);
        v21.a = C6;
FuzzerInjectionPoint(17);
        const v22 = {};
FuzzerInjectionPoint(18);
        v22.g = -2n;
FuzzerInjectionPoint(19);
        v22.d = a10;
FuzzerInjectionPoint(20);
        v22.a = -22725n;
FuzzerInjectionPoint(21);
        return 268435456n;
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
const v23 = new C6();
FuzzerInjectionPoint(25);
new C6();
FuzzerInjectionPoint(26);
const v25 = new C6();
FuzzerInjectionPoint(27);
v25[4];
FuzzerInjectionPoint(28);
class C27 extends C6 {

    static b;

    valueOf(a29, a30) {
FuzzerInjectionPoint(31);
        const v54 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x02, 0x60, 0x00, 0x00, 0x60, 0x04, 0x7C, 0x7F, 0x7C, 0x7F,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01, 0x00, 0x05,

            0x03, 0x01, 0x04, 0x04, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06,

            0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00, 0x00,

            0x00, 0xF0, 0x7F, 0x0B, 0x07, 0x0C, 0x02, 0x02, 0x77, 0x30,

            0x00, 0x00, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01,

            0x00, 0x0A, 0x97, 0x01, 0x01, 0x94, 0x01, 0x0F, 0x01, 0x7F,

            0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D,

            0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7D,

            0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7E, 0x41, 0xA5,

            0x9C, 0x01, 0x21, 0x04, 0x41, 0xEF, 0xFF, 0xFF, 0xFF, 0x00,

            0x21, 0x05, 0x41, 0x05, 0x21, 0x06, 0x43, 0x00, 0x00, 0x00,

            0xC0, 0x21, 0x07, 0x43, 0x00, 0x24, 0x74, 0x49, 0x21, 0x08,

            0x43, 0x00, 0x00, 0x80, 0xBF, 0x21, 0x09, 0x44, 0x16, 0x56,

            0xE7, 0x9E, 0xAF, 0x03, 0xD2, 0xBC, 0x21, 0x0A, 0x44, 0x00,

            0x00, 0x00, 0x00, 0x00, 0x40, 0x8F, 0xC0, 0x21, 0x0B, 0x44,

            0x52, 0x2D, 0x59, 0x0F, 0x3E, 0x70, 0xDE, 0x3F, 0x21, 0x0C,

            0x43, 0x7D, 0x1D, 0x90, 0xA6, 0x21, 0x0D, 0x43, 0x00, 0x00,

            0x80, 0xFF, 0x21, 0x0E, 0x43, 0x00, 0x00, 0xA0, 0x40, 0x21,

            0x0F, 0x20, 0x09, 0x8F, 0x21, 0x10, 0x20, 0x0F, 0xFC, 0x00,

            0x21, 0x11, 0x42, 0x81, 0x02, 0x21, 0x12, 0x20, 0x12, 0x20,

            0x12, 0x3E, 0x00, 0x0A, 0x0B,

        ])));
FuzzerInjectionPoint(56);
        const v55 = v54.exports;
FuzzerInjectionPoint(57);
        v23["o"](268435456n, "o", a30, "o", "o");
FuzzerInjectionPoint(58);
        return v55;
FuzzerInjectionPoint(59);
    }

    [16n] = -22725n;

    [-22725n] = 1073741824n;

}
FuzzerInjectionPoint(63);
const v58 = new C27();
FuzzerInjectionPoint(64);
v58[16];
FuzzerInjectionPoint(65);
const v60 = new C27();
FuzzerInjectionPoint(66);
v60[16] = v60;
FuzzerInjectionPoint(67);
const v61 = new C27();
FuzzerInjectionPoint(68);
v61[16];
FuzzerInjectionPoint(69);
function F63() {
FuzzerInjectionPoint(70);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(71);
    v61.d = 536870889;
FuzzerInjectionPoint(72);
    this.c = 536870889;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
const v66 = new F63();
FuzzerInjectionPoint(75);
const v67 = new F63();
FuzzerInjectionPoint(76);
try { new WeakSet(); } catch (e) {}
FuzzerInjectionPoint(77);
let {"c":v70,"d":v71,"f":v72,} = F63;
FuzzerInjectionPoint(78);
v70 ?? v70;
FuzzerInjectionPoint(79);
v71 ?? v71;
FuzzerInjectionPoint(80);
v72 ?? v72;
FuzzerInjectionPoint(81);
F63 < F63;
FuzzerInjectionPoint(82);
let v77 = new WebAssembly.Memory({ initial: 5, maximum: 17706, address: 'i32' });
FuzzerInjectionPoint(83);
let v78 = new WebAssembly.Tag({parameters: ["f64", "f32", "f32", "i32", "i32", "i32", "f32", "i32", "i64"]});
FuzzerInjectionPoint(84);
const v79 = WeakSet?.apply;
FuzzerInjectionPoint(85);
try { new v79(v66, F63); } catch (e) {}
FuzzerInjectionPoint(86);
new WeakSet();
FuzzerInjectionPoint(87);
let v82 = 1.6250695927787994e+308;
FuzzerInjectionPoint(88);
v82++;
FuzzerInjectionPoint(89);
1024 == 1024;
FuzzerInjectionPoint(90);
5 - 5;
FuzzerInjectionPoint(91);
-5;
FuzzerInjectionPoint(92);
-4 | -4;
FuzzerInjectionPoint(93);
function f91(a92, a93, a94) {
FuzzerInjectionPoint(94);
    a92.arguments;
FuzzerInjectionPoint(95);
    a92.c = a92;
FuzzerInjectionPoint(96);
    a93.b = a93;
FuzzerInjectionPoint(97);
    const v96 = C27?.constructor;
FuzzerInjectionPoint(98);
    try { v96.apply(5, v71); } catch (e) {}
FuzzerInjectionPoint(99);
    let v98;
FuzzerInjectionPoint(100);
    try { v98 = new v96(); } catch (e) {}
FuzzerInjectionPoint(101);
    try { v98(); } catch (e) {}
FuzzerInjectionPoint(102);
    const v102 = {

        get h() {
FuzzerInjectionPoint(104);
            v67.c /= v82;
FuzzerInjectionPoint(105);
            v67[1];
FuzzerInjectionPoint(106);
            return this;
FuzzerInjectionPoint(107);
        },

        b: v66,

        [F63]: a92,

        h: a94,

        e: WeakSet,

    };
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
const v107 = new Set();
FuzzerInjectionPoint(115);
let v108 = [0.8906286275430941,-1000000000.0,v107,-1000000000.0,0.8906286275430941];
FuzzerInjectionPoint(116);
const v109 = [-1000000000000.0,v107,-1000000000000.0,Set,Set];
FuzzerInjectionPoint(117);
class C110 {

    p(a112, a113) {
FuzzerInjectionPoint(119);
        const v114 = {};
FuzzerInjectionPoint(120);
        const v115 = {};
FuzzerInjectionPoint(121);
        const v116 = {};
FuzzerInjectionPoint(122);
        const v117 = {};
FuzzerInjectionPoint(123);
    }

}
FuzzerInjectionPoint(125);
const v118 = new C110();
FuzzerInjectionPoint(126);
try { C110.p(C110, Set); } catch (e) {}
FuzzerInjectionPoint(127);
new C110();
FuzzerInjectionPoint(128);
v108 = v109;
FuzzerInjectionPoint(129);
const v125 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01,

    0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00,

    0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x77, 0x74,

    0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(136);
v125.exports;
FuzzerInjectionPoint(137);
let v127;
FuzzerInjectionPoint(138);
try { v127 = C110(); } catch (e) {}
FuzzerInjectionPoint(139);
v127 ?? v127;
FuzzerInjectionPoint(140);
const v129 = {};
FuzzerInjectionPoint(141);
v129.h = v129;
FuzzerInjectionPoint(142);
const v130 = {};
FuzzerInjectionPoint(143);
const v131 = {};
FuzzerInjectionPoint(144);
v131.a = v118;
FuzzerInjectionPoint(145);
v131.b = v109;
FuzzerInjectionPoint(146);
const v132 = {};
FuzzerInjectionPoint(147);
gc();
FuzzerInjectionPoint(148);
const v137 = f91(this, v118, f91)?.constructor;
FuzzerInjectionPoint(149);
try { new v137(); } catch (e) {}
FuzzerInjectionPoint(150);
%PrepareFunctionForOptimization(f91);
FuzzerInjectionPoint(151);
f91(this, v118, f91);
FuzzerInjectionPoint(152);
f91(this, v118, f91);
FuzzerInjectionPoint(153);
%OptimizeMaglevOnNextCall(f91);
FuzzerInjectionPoint(154);
f91(this, v118, f91);
FuzzerInjectionPoint(155);
v132.e = Set;
FuzzerInjectionPoint(156);
v132.a = v118;
FuzzerInjectionPoint(157);
v132.b = -1000000000000.0;