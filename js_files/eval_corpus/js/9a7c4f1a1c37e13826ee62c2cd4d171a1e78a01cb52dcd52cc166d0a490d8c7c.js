
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -416435634;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
v5.c %= v3;
FuzzerInjectionPoint(9);
const v6 = {};
FuzzerInjectionPoint(10);
new Int16Array(8);
FuzzerInjectionPoint(11);
function F15(a17, a18, a19) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    class C20 {

    }
FuzzerInjectionPoint(15);
    const v22 = new Proxy(C20, Reflect);
FuzzerInjectionPoint(16);
    v22.h = v22;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F15(Reflect, F15, F15);
FuzzerInjectionPoint(19);
new Uint32Array(0);
FuzzerInjectionPoint(20);
const v31 = [false,[false,false],false];
FuzzerInjectionPoint(21);
function f32(a33) {
FuzzerInjectionPoint(22);
    const v41 = {

        n(a35, a36) {
FuzzerInjectionPoint(24);
            const t0 = {};
FuzzerInjectionPoint(25);
            t0.d = false;
FuzzerInjectionPoint(26);
            const v38 = {};
FuzzerInjectionPoint(27);
            v38.d = false;
FuzzerInjectionPoint(28);
            v38.h = a35;
FuzzerInjectionPoint(29);
            const v39 = {};
FuzzerInjectionPoint(30);
            v39.d = false;
FuzzerInjectionPoint(31);
            v39.h = a35;
FuzzerInjectionPoint(32);
            v39.e = a35;
FuzzerInjectionPoint(33);
            const v40 = {};
FuzzerInjectionPoint(34);
            v40.d = false;
FuzzerInjectionPoint(35);
            v40.h = a35;
FuzzerInjectionPoint(36);
            v40.c = this;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return v41;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f32(false);
FuzzerInjectionPoint(42);
const v43 = f32(v31, v31, f32);
FuzzerInjectionPoint(43);
const v44 = [-1437439276,536870887,14,-4294967296];
FuzzerInjectionPoint(44);
const v45 = [-49927,1152044853,-560062223,-884,45563,268435440,-8,5];
FuzzerInjectionPoint(45);
const v46 = [536870889,-8,536870912,1073741824];
FuzzerInjectionPoint(46);
function F50(a52, a53, a54, a55) {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
    F50.e = v31;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
new F50(v43, "g", v44, v45);
FuzzerInjectionPoint(51);
new F50(v31, "g", v44, v46);
FuzzerInjectionPoint(52);
new F50(v31, "a", false);
FuzzerInjectionPoint(53);
const v65 = 8.392287677094101e+305 ^ 8.392287677094101e+305;
FuzzerInjectionPoint(54);
class C66 {

    #o(a68, a69) {
FuzzerInjectionPoint(56);
        let v67 = this;
FuzzerInjectionPoint(57);
        for (let v70 = 0; v70 < 55; v70++) {
FuzzerInjectionPoint(58);
            v67 += v65;
FuzzerInjectionPoint(59);
            const v71 = %WasmStruct();
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
        super.e &= a68;
FuzzerInjectionPoint(62);
        v67.h ??= 441.0641350569722;
FuzzerInjectionPoint(63);
        return a68;
FuzzerInjectionPoint(64);
    }

}
FuzzerInjectionPoint(66);
C66.f = C66;
FuzzerInjectionPoint(67);
new C66();
FuzzerInjectionPoint(68);
try {
FuzzerInjectionPoint(69);
const t0 = 65537;
FuzzerInjectionPoint(70);
new t0();
FuzzerInjectionPoint(71);
} catch (e) {}
FuzzerInjectionPoint(72);
const v74 = new C66();
FuzzerInjectionPoint(73);
const v75 = v74?.constructor;
FuzzerInjectionPoint(74);
try { new v75(); } catch (e) {}
FuzzerInjectionPoint(75);
new C66();
FuzzerInjectionPoint(76);
[-13.976302246538694,-6.597215313307487,-2.0,0.7302103676738428,585.3685520825643,Infinity,1000000.0];
FuzzerInjectionPoint(77);
[0.32321835130510934];
FuzzerInjectionPoint(78);
[2.0,310.92363181408973,-329.30123350758595,-1.2468494670328855e+306,-1.0,0.5405606377519709,14.777436610533528,0.08516313532755715,1000000.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(79);
-1n ^ -1n;
FuzzerInjectionPoint(80);
/O(ab)\1/dvs;
FuzzerInjectionPoint(81);
const v86 = /a$/ugy;
FuzzerInjectionPoint(82);
const v87 = /[(?:a+){0,0}]/usg;
FuzzerInjectionPoint(83);
("536870887").normalize();
FuzzerInjectionPoint(84);
function f93(a94, a95) {
FuzzerInjectionPoint(85);
    const v105 = {

        ["undefined"](a97, a98) {
FuzzerInjectionPoint(87);
            const v102 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

                0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

                0x05, 0x06, 0x01, 0x05, 0x02, 0xBA, 0xEC, 0x0C, 0x0D, 0x03,

                0x01, 0x00, 0x00, 0x06, 0x08, 0x01, 0x7F, 0x00, 0x41, 0xB5,

                0xAF, 0x7D, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30,

                0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

            ])));
FuzzerInjectionPoint(95);
            v102.exports;
FuzzerInjectionPoint(96);
            try { this(a95, v86, a94, this, a97); } catch (e) {}
FuzzerInjectionPoint(97);
            return v102;
FuzzerInjectionPoint(98);
        },

        d: "undefined",

        h: "undefined",

        ...a94,

        a: "atanh",

    };
FuzzerInjectionPoint(104);
    return v105;
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f93(v87);
FuzzerInjectionPoint(107);
const v107 = f93(v86, "atanh");
FuzzerInjectionPoint(108);
/\11/msgiy;
FuzzerInjectionPoint(109);
const v109 = f93(v86, "p");
FuzzerInjectionPoint(110);
const v112 = new Int32Array(7);
FuzzerInjectionPoint(111);
function f114(a115) {
FuzzerInjectionPoint(112);
    function f117(a118) {
FuzzerInjectionPoint(113);
        ("undefined").trimLeft(a115, a118, a118, a118, ...v112, v109);
FuzzerInjectionPoint(114);
    }
FuzzerInjectionPoint(115);
    this.onmessage = f117;
FuzzerInjectionPoint(116);
    var c = this;
FuzzerInjectionPoint(117);
}
FuzzerInjectionPoint(118);
const v123 = [f93];
FuzzerInjectionPoint(119);
const v124 = { arguments: v123, type: "function" };
FuzzerInjectionPoint(120);
new Uint8Array(1024);
FuzzerInjectionPoint(121);
const v128 = %WasmStruct();
FuzzerInjectionPoint(122);
try {
FuzzerInjectionPoint(123);
} catch(e129) {
FuzzerInjectionPoint(124);
}
FuzzerInjectionPoint(125);
class C130 {

}
FuzzerInjectionPoint(127);
function f133(a134, a135) {
FuzzerInjectionPoint(128);
    const v136 = { [a134]: a134, [WeakSet]: a135, h: a134, b: C130 };
FuzzerInjectionPoint(129);
}
FuzzerInjectionPoint(130);
const v138 = [];
FuzzerInjectionPoint(131);
class C141 {

}
FuzzerInjectionPoint(133);
function f143(a144, a145) {
FuzzerInjectionPoint(134);
    a145--;
FuzzerInjectionPoint(135);
    a144 ?? a144;
FuzzerInjectionPoint(136);
    const v148 = a145 ?? a145;
FuzzerInjectionPoint(137);
    const v149 = v148 ?? v148;
FuzzerInjectionPoint(138);
    v149 >>> v149;
FuzzerInjectionPoint(139);
    const v151 = { [a144]: a144, [WeakSet]: a145, h: a144, b: v138 };
FuzzerInjectionPoint(140);
    v151[0] = v151;
FuzzerInjectionPoint(141);
}
FuzzerInjectionPoint(142);
const v153 = [-268435456,35055,-4294967297,561981768,-21132,-1];
FuzzerInjectionPoint(143);
const v154 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(144);
v153[1];
FuzzerInjectionPoint(145);
v154[1073741825] = -576n;
FuzzerInjectionPoint(146);
%VerifyType(v153);
FuzzerInjectionPoint(147);
[-256,-8,256,-4,-4294967295,-9,-1073741824,3,16,-43377];
FuzzerInjectionPoint(148);
[-86758438,7,536870887,4,1917,536870889,10];
FuzzerInjectionPoint(149);
[48291,-4294967297,536870889,1231,10000,15,0,536870888,268435440];
FuzzerInjectionPoint(150);
"g" * v46;
FuzzerInjectionPoint(151);
v31[v107] = C141;
FuzzerInjectionPoint(152);
delete v154.length;
FuzzerInjectionPoint(153);
try { ("function").map(); } catch (e) {}
FuzzerInjectionPoint(154);
try {
FuzzerInjectionPoint(155);
} catch(e168) {
FuzzerInjectionPoint(156);
}
FuzzerInjectionPoint(157);
new BigInt64Array();
FuzzerInjectionPoint(158);
function f172() {
FuzzerInjectionPoint(159);
    return Uint8ClampedArray;
FuzzerInjectionPoint(160);
}
FuzzerInjectionPoint(161);
const v173 = `4294967295${647512162n}1073741824${f172}bdP${1434125896n}d${v153}arguments`;
FuzzerInjectionPoint(162);
try {
FuzzerInjectionPoint(163);
    v173.localeCompare(v173);
FuzzerInjectionPoint(164);
} catch(e175) {
FuzzerInjectionPoint(165);
}
FuzzerInjectionPoint(166);
const v181 = { type: "minor" };
FuzzerInjectionPoint(167);
for (let v182 = 0; v182 < 5; v182++) {
FuzzerInjectionPoint(168);
    const t174 = "async";
FuzzerInjectionPoint(169);
    t174["p" + v182] = v182;
FuzzerInjectionPoint(170);
}
FuzzerInjectionPoint(171);
v181.execution;
FuzzerInjectionPoint(172);
class C190 {

    constructor(a192, a193) {
FuzzerInjectionPoint(174);
    }

}
FuzzerInjectionPoint(176);
new Uint16Array(15, 268435456, -2);
FuzzerInjectionPoint(177);
class C196 {

}
FuzzerInjectionPoint(179);
const v197 = {};
FuzzerInjectionPoint(180);
new C190();
FuzzerInjectionPoint(181);
const v199 = new C190();
FuzzerInjectionPoint(182);
v199.length = v199;