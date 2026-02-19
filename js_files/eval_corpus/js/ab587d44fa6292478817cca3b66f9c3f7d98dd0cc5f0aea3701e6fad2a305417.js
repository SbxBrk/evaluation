
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.f = a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = new F5(v1);
FuzzerInjectionPoint(8);
    v10.c = v10;
FuzzerInjectionPoint(9);
    const v11 = v10.f;
FuzzerInjectionPoint(10);
    v11.b = v11;
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new Date();
FuzzerInjectionPoint(14);
[-0.0,-4.786699641057465,1000000.0,0.9570929600941576,3.0];
FuzzerInjectionPoint(15);
[-1e-15,-2.220446049250313e-16,-274803.2301279699,1000.0,515386.19258906646,2.220446049250313e-16,5.0,596820.7616523432,583740.3666374173,705.9591383979546];
FuzzerInjectionPoint(16);
[1.1459449612729534e+308,-333178.92499150406,1.0,4.0,-9.795534555372887];
FuzzerInjectionPoint(17);
[65536,1,257,268435439,-16,16812,0,-260833215,1073741824];
FuzzerInjectionPoint(18);
[5,-10,-12,440081044];
FuzzerInjectionPoint(19);
[-58163,236548648];
FuzzerInjectionPoint(20);
for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(21);
    v22 >> v22;
FuzzerInjectionPoint(22);
    const v25 = v22.valueOf();
FuzzerInjectionPoint(23);
    v25 >>> v25;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v30 = ["m","m","undefined","symbol"];
FuzzerInjectionPoint(26);
const v31 = ["undefined",v30,v30,v30,"symbol"];
FuzzerInjectionPoint(27);
[v31,v31,"m",v31];
FuzzerInjectionPoint(28);
new BigUint64Array(3916);
FuzzerInjectionPoint(29);
const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x01, 0x60, 0x0A, 0x7D, 0x7C, 0x7E, 0x7F, 0x7D, 0x7C, 0x7E,

    0x7F, 0x7C, 0x7E, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01,

    0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(36);
new WeakMap();
FuzzerInjectionPoint(37);
const v48 = new Float32Array(127);
FuzzerInjectionPoint(38);
const v49 = v30.constructor;
FuzzerInjectionPoint(39);
try { new v49(v48, v48); } catch (e) {}
FuzzerInjectionPoint(40);
const v53 = new Float64Array(4);
FuzzerInjectionPoint(41);
new Uint8ClampedArray(4024);
FuzzerInjectionPoint(42);
new Uint8ClampedArray(512);
FuzzerInjectionPoint(43);
const v61 = new Set();
FuzzerInjectionPoint(44);
const v62 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];
FuzzerInjectionPoint(45);
const v63 = [348.8277428642059];
FuzzerInjectionPoint(46);
const v64 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];
FuzzerInjectionPoint(47);
function F65(a67, a68) {
FuzzerInjectionPoint(48);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
    this.b = a68;
FuzzerInjectionPoint(50);
    this.a = a68;
FuzzerInjectionPoint(51);
    this.g = a68;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
function f69() {
FuzzerInjectionPoint(54);
    class C70 {

    }
FuzzerInjectionPoint(56);
    class C71 extends C70 {

    }
FuzzerInjectionPoint(58);
    function f72(a73, a74) {
FuzzerInjectionPoint(59);
        const v75 = { c: C71 };
FuzzerInjectionPoint(60);
        return f72;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f72(f72(C70, f69), f69);
FuzzerInjectionPoint(63);
    %OptimizeMaglevOnNextCall(f72);
FuzzerInjectionPoint(64);
    f72();
FuzzerInjectionPoint(65);
    return f72;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
const v79 = new F65(v64, v63);
FuzzerInjectionPoint(68);
const v80 = new F65(v61, v63);
FuzzerInjectionPoint(69);
let v81 = 0;
FuzzerInjectionPoint(70);
while (v81 < 9) {
FuzzerInjectionPoint(71);
    const t75 = "undefined";
FuzzerInjectionPoint(72);
    t75.__proto__ = v53;
FuzzerInjectionPoint(73);
    v81++;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
const v85 = new F65(v80, v64);
FuzzerInjectionPoint(76);
function f87(a88) {
FuzzerInjectionPoint(77);
    return Int32Array.map();
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
WeakSet[Symbol.toPrimitive] = f87;
FuzzerInjectionPoint(80);
try { ("flags").substring(WeakSet); } catch (e) {}
FuzzerInjectionPoint(81);
function f95(a96, a97, a98, a99) {
FuzzerInjectionPoint(82);
    const v127 = {

        ...a97,

        g: Set,

        ...v61,

        [v64]: a97,

        a: Set,

        toString(a101, a102, a103, a104) {
FuzzerInjectionPoint(89);
            a97.valueOf = a99;
FuzzerInjectionPoint(90);
            function f107(a108) {
FuzzerInjectionPoint(91);
                const v112 = {

                    g: a108,

                    toString(a110, a111) {
FuzzerInjectionPoint(94);
                        return a108;
FuzzerInjectionPoint(95);
                    },

                    ["d"]: "length",

                    6: v62,

                    65537: a108,

                    h: a108,

                };
FuzzerInjectionPoint(101);
                return v112;
FuzzerInjectionPoint(102);
            }
FuzzerInjectionPoint(103);
            const v113 = f107();
FuzzerInjectionPoint(104);
            const v114 = f107(v113);
FuzzerInjectionPoint(105);
            function f115(a116, a117, a118, a119) {
FuzzerInjectionPoint(106);
                return { ...v113, __proto__: v114, 3050677988: a116 };
FuzzerInjectionPoint(107);
            }
FuzzerInjectionPoint(108);
            f115(v114, v114, "length", "length");
FuzzerInjectionPoint(109);
            return a104;
FuzzerInjectionPoint(110);
        },

        type: "undefined",

        n(a123, a124, a125, a126) {
FuzzerInjectionPoint(113);
            return -65537n;
FuzzerInjectionPoint(114);
        },

        e: v40,

        ...a99,

        [a99]: a97,

        e: Set,

        [a98]: v61,

        __proto__: v63,

        h: a96,

    };
FuzzerInjectionPoint(123);
    ("IQpF4").repeat();
FuzzerInjectionPoint(124);
    -"symbol";
FuzzerInjectionPoint(125);
    new Int16Array(16);
FuzzerInjectionPoint(126);
    new Float64Array(12);
FuzzerInjectionPoint(127);
    new Float32Array(822);
FuzzerInjectionPoint(128);
    function f141() {
FuzzerInjectionPoint(129);
        const v145 = {

            ["1000"]: "1000",

            set e(a144) {
FuzzerInjectionPoint(132);
            },

        };
FuzzerInjectionPoint(134);
        return v145;
FuzzerInjectionPoint(135);
    }
FuzzerInjectionPoint(136);
    Object.defineProperty(f141, "e", { writable: true, configurable: true, enumerable: true, value: -465878.34986973205 });
FuzzerInjectionPoint(137);
    return v127;
FuzzerInjectionPoint(138);
}
FuzzerInjectionPoint(139);
f95(v64, v85, v63, v79);
FuzzerInjectionPoint(140);
class C148 extends Uint32Array {

}
FuzzerInjectionPoint(142);
const v149 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(148);
f95(v62, v85, v64, v79);
FuzzerInjectionPoint(149);
f95(v62, v79, v63, v80);
FuzzerInjectionPoint(150);
const v155 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(151);
const v156 = [-16787,-1098236850];
FuzzerInjectionPoint(152);
const v157 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(153);
function F158(a160, a161) {
FuzzerInjectionPoint(154);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(155);
    this.f = a160;
FuzzerInjectionPoint(156);
    this.g = a160;
FuzzerInjectionPoint(157);
}
FuzzerInjectionPoint(158);
new F158(v156, v155);
FuzzerInjectionPoint(159);
new F158(v155, v155);
FuzzerInjectionPoint(160);
const v164 = new F158(v155, v155);
FuzzerInjectionPoint(161);
[v164,v156,[v155,1e-15,0.7445986454425726,v156,-207.33561035990272],-207.33561035990272,v157];
FuzzerInjectionPoint(162);
const v171 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0A,

    0x01, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x0D,

    0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(169);
gc();
FuzzerInjectionPoint(170);
class C175 extends Array {

}
FuzzerInjectionPoint(172);
function f176(a177, a178) {
FuzzerInjectionPoint(173);
}
FuzzerInjectionPoint(174);
function f179() {
FuzzerInjectionPoint(175);
    for (let v180 = 0; v180 < 5; v180++) {
FuzzerInjectionPoint(176);
    }
FuzzerInjectionPoint(177);
}
FuzzerInjectionPoint(178);
function F181(a183, a184) {
FuzzerInjectionPoint(179);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(180);
}
FuzzerInjectionPoint(181);
class C185 {

    #valueOf(a187, a188) {
FuzzerInjectionPoint(183);
    }

    constructor(a190) {
FuzzerInjectionPoint(185);
    }

}
FuzzerInjectionPoint(187);
const v191 = new C185();
FuzzerInjectionPoint(188);
function f193(a194) {
FuzzerInjectionPoint(189);
    const v196 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x07, 0x01, 0x7F, 0x00, 0x41, 0x80, 0x04, 0x0B, 0x07,

        0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01,

        0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(196);
}
FuzzerInjectionPoint(197);
f193(f193);
FuzzerInjectionPoint(198);
class C198 {

}
FuzzerInjectionPoint(200);
const v199 = 257 !== 257;
FuzzerInjectionPoint(201);
function f200(a201, a202, a203) {
FuzzerInjectionPoint(202);
    const v204 = {};
FuzzerInjectionPoint(203);
}
FuzzerInjectionPoint(204);
try {
FuzzerInjectionPoint(205);
    f200(v199, v191, false);
FuzzerInjectionPoint(206);
} catch(e207) {
FuzzerInjectionPoint(207);
}