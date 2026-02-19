
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    m() {
FuzzerInjectionPoint(4);
        this[1] = this;
FuzzerInjectionPoint(5);
        const v3 = this instanceof v0;
FuzzerInjectionPoint(6);
        v0.length = v3;
FuzzerInjectionPoint(7);
        return v3;
FuzzerInjectionPoint(8);
    }

    static #a = v0;

    static p() {
FuzzerInjectionPoint(11);
        let v9 = v0 && v0;
FuzzerInjectionPoint(12);
        Math.asin(v0);
FuzzerInjectionPoint(13);
        Math.round(10000);
FuzzerInjectionPoint(14);
        +10000;
FuzzerInjectionPoint(15);
        --v9;
FuzzerInjectionPoint(16);
        Math.random();
FuzzerInjectionPoint(17);
        this % v9;
FuzzerInjectionPoint(18);
        return v9;
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
const v16 = new C1();
FuzzerInjectionPoint(22);
const v17 = new C1();
FuzzerInjectionPoint(23);
const v18 = new C1();
FuzzerInjectionPoint(24);
const v19 = v18?.__lookupGetter__;
FuzzerInjectionPoint(25);
try { new v19(v0); } catch (e) {}
FuzzerInjectionPoint(26);
function f21(a22) {
FuzzerInjectionPoint(27);
    const v37 = {

        [v16]: v17,

        b: v18,

        ...v0,

        [v17](a24, a25, a26) {
FuzzerInjectionPoint(32);
            super[this];
FuzzerInjectionPoint(33);
            const v31 = v0 % -10;
FuzzerInjectionPoint(34);
            const v32 = Math.max(v0);
FuzzerInjectionPoint(35);
            Math.asinh(-v31);
FuzzerInjectionPoint(36);
            v0--;
FuzzerInjectionPoint(37);
            Math.asinh(-1000000.0);
FuzzerInjectionPoint(38);
            return v32;
FuzzerInjectionPoint(39);
        },

    };
FuzzerInjectionPoint(41);
    return v37;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
try { new f21(v17); } catch (e) {}
FuzzerInjectionPoint(44);
const v39 = f21(v18);
FuzzerInjectionPoint(45);
f21(v16);
FuzzerInjectionPoint(46);
const v41 = f21(v0);
FuzzerInjectionPoint(47);
class C42 {

    static toString(a44, a45) {
FuzzerInjectionPoint(49);
        C1[v41];
FuzzerInjectionPoint(50);
        const v47 = {

            apply: f21,

            construct: f21,

            defineProperty: f21,

            get: f21,

            set: f21,

        };
FuzzerInjectionPoint(57);
        new Proxy(v0, v47);
FuzzerInjectionPoint(58);
        return v16;
FuzzerInjectionPoint(59);
    }

    static #b = v16;

}
FuzzerInjectionPoint(62);
new C42();
FuzzerInjectionPoint(63);
const v51 = new C42();
FuzzerInjectionPoint(64);
const v52 = v51?.__defineGetter__;
FuzzerInjectionPoint(65);
try { new v52(v16, v16); } catch (e) {}
FuzzerInjectionPoint(66);
const v54 = new C42();
FuzzerInjectionPoint(67);
const v55 = v54?.constructor;
FuzzerInjectionPoint(68);
try { new v55(); } catch (e) {}
FuzzerInjectionPoint(69);
const t68 = "atan2";
FuzzerInjectionPoint(70);
t68[1] = "atan2";
FuzzerInjectionPoint(71);
-9 === -9;
FuzzerInjectionPoint(72);
("fQbc")[3];
FuzzerInjectionPoint(73);
class C65 {

    set d(a67) {
FuzzerInjectionPoint(75);
        -9 <= this ? -9 : this;
FuzzerInjectionPoint(76);
        this.__proto__ = "atan2";
FuzzerInjectionPoint(77);
        const v73 = {

            a: 536870888,

            ...SharedArrayBuffer,

            get b() {
FuzzerInjectionPoint(81);
            },

            a: 536870888,

            maxByteLength: 536870888,

        };
FuzzerInjectionPoint(85);
        const v75 = new SharedArrayBuffer(64, v73);
FuzzerInjectionPoint(86);
        536870912 > -1422665183n;
FuzzerInjectionPoint(87);
        const v81 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x00, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x14, 0xC0, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(94);
        new Float64Array(v75);
FuzzerInjectionPoint(95);
        const v83 = [];
FuzzerInjectionPoint(96);
        const v84 = { __proto__: v83, ...v83 };
FuzzerInjectionPoint(97);
    }

}
FuzzerInjectionPoint(99);
const v85 = new C65();
FuzzerInjectionPoint(100);
v85.d;
FuzzerInjectionPoint(101);
const v87 = v85?.constructor;
FuzzerInjectionPoint(102);
try { new v87(); } catch (e) {}
FuzzerInjectionPoint(103);
try { new v87(); } catch (e) {}
FuzzerInjectionPoint(104);
new C65();
FuzzerInjectionPoint(105);
new C65();
FuzzerInjectionPoint(106);
let v94;
FuzzerInjectionPoint(107);
try { v94 = ("undefined").valueOf(); } catch (e) {}
FuzzerInjectionPoint(108);
try { v94.substr(v85, v85); } catch (e) {}
FuzzerInjectionPoint(109);
try { ("symbol").trimLeft(); } catch (e) {}
FuzzerInjectionPoint(110);
function f99() {
FuzzerInjectionPoint(111);
    return "FlQ3y";
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
function f100(a101, a102) {
FuzzerInjectionPoint(114);
    return a101;
FuzzerInjectionPoint(115);
}
FuzzerInjectionPoint(116);
Map.name = Map;
FuzzerInjectionPoint(117);
class C107 extends Map {

    static {
FuzzerInjectionPoint(119);
        this.h = this;
FuzzerInjectionPoint(120);
        try { Map(); } catch (e) {}
FuzzerInjectionPoint(121);
        const v113 = { execution: "async", type: "major" };
FuzzerInjectionPoint(122);
        v113.d = v113;
FuzzerInjectionPoint(123);
        gc(v113);
FuzzerInjectionPoint(124);
    }

    [Map];

}
FuzzerInjectionPoint(127);
C107.g = C107;
FuzzerInjectionPoint(128);
const v115 = new C107();
FuzzerInjectionPoint(129);
try { v115.get(v85); } catch (e) {}
FuzzerInjectionPoint(130);
new C107();
FuzzerInjectionPoint(131);
new C107();
FuzzerInjectionPoint(132);
1223 >> 1223;
FuzzerInjectionPoint(133);
Float64Array.f = Float64Array;
FuzzerInjectionPoint(134);
const v122 = new Float64Array(1223);
FuzzerInjectionPoint(135);
const v123 = v122[1144];
FuzzerInjectionPoint(136);
v123 >= v123;
FuzzerInjectionPoint(137);
new Uint32Array(6);
FuzzerInjectionPoint(138);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(139);
function f131(a132) {
FuzzerInjectionPoint(140);
    return a132;
FuzzerInjectionPoint(141);
}
FuzzerInjectionPoint(142);
Symbol.iterator = Symbol;
FuzzerInjectionPoint(143);
let v136;
FuzzerInjectionPoint(144);
try { v136 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(145);
v136 ?? v136;
FuzzerInjectionPoint(146);
const v138 = Symbol.iterator;
FuzzerInjectionPoint(147);
Symbol.for(v138.description);
FuzzerInjectionPoint(148);
Symbol.for(v138.description);
FuzzerInjectionPoint(149);
const v152 = {

    [v138]() {
FuzzerInjectionPoint(151);
        this.a = this;
FuzzerInjectionPoint(152);
        const v151 = {

            next() {
FuzzerInjectionPoint(154);
                return this;
FuzzerInjectionPoint(155);
            },

            get g() {
FuzzerInjectionPoint(157);
                return 6;
FuzzerInjectionPoint(158);
            },

        };
FuzzerInjectionPoint(160);
        v151.return = "b";
FuzzerInjectionPoint(161);
        return v151;
FuzzerInjectionPoint(162);
    },

};
FuzzerInjectionPoint(164);
v152.d = v152;
FuzzerInjectionPoint(165);
v152.e = v152;
FuzzerInjectionPoint(166);
class C153 {

    static {
FuzzerInjectionPoint(168);
        this.length;
FuzzerInjectionPoint(169);
        try { this.__proto__(); } catch (e) {}
FuzzerInjectionPoint(170);
        function f157(a158, a159, a160, a161) {
FuzzerInjectionPoint(171);
            a161 ?? a161;
FuzzerInjectionPoint(172);
            const v163 = a158 >> a158;
FuzzerInjectionPoint(173);
            v163 ^ v163;
FuzzerInjectionPoint(174);
            const v165 = a160?.__lookupGetter__;
FuzzerInjectionPoint(175);
            let v166;
FuzzerInjectionPoint(176);
            try { v166 = new v165(6); } catch (e) {}
FuzzerInjectionPoint(177);
            v166 ?? v166;
FuzzerInjectionPoint(178);
            const v168 = a161 ?? a161;
FuzzerInjectionPoint(179);
            v168 ?? v168;
FuzzerInjectionPoint(180);
            try {
FuzzerInjectionPoint(181);
                [] = a160;
FuzzerInjectionPoint(182);
                const v170 = new f157(C153, f157, a159, a158);
FuzzerInjectionPoint(183);
                v170 ? v170 : Symbol;
FuzzerInjectionPoint(184);
                a158[9] /= f131;
FuzzerInjectionPoint(185);
            } catch(e172) {
FuzzerInjectionPoint(186);
                e172.message = e172;
FuzzerInjectionPoint(187);
            }
FuzzerInjectionPoint(188);
            return this;
FuzzerInjectionPoint(189);
        }
FuzzerInjectionPoint(190);
        const v173 = f157(13n, 256n, v152);
FuzzerInjectionPoint(191);
        v173 ?? v173;
FuzzerInjectionPoint(192);
        v173 ?? v173;
FuzzerInjectionPoint(193);
    }

}
FuzzerInjectionPoint(195);
try { C153.toString(); } catch (e) {}
FuzzerInjectionPoint(196);
let v177;
FuzzerInjectionPoint(197);
try { v177 = new C153(); } catch (e) {}
FuzzerInjectionPoint(198);
const v178 = v177?.constructor;
FuzzerInjectionPoint(199);
try { new v178(); } catch (e) {}
FuzzerInjectionPoint(200);
const v180 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(201);
v180[0];
FuzzerInjectionPoint(202);
try { v180.at("e"); } catch (e) {}
FuzzerInjectionPoint(203);
for (let v183 = 0; v183 < 5; v183++) {
FuzzerInjectionPoint(204);
    const v184 = v180[v183];
FuzzerInjectionPoint(205);
    v184 - v184;
FuzzerInjectionPoint(206);
    const v186 = [v184];
FuzzerInjectionPoint(207);
    v186[0] = v186;
FuzzerInjectionPoint(208);
    const t212 = "-8";
FuzzerInjectionPoint(209);
    t212[1] = "-8";
FuzzerInjectionPoint(210);
    const v189 = ArrayBuffer.prototype;
FuzzerInjectionPoint(211);
    try { v189.transfer(); } catch (e) {}
FuzzerInjectionPoint(212);
    const v191 = new ArrayBuffer();
FuzzerInjectionPoint(213);
    let v192;
FuzzerInjectionPoint(214);
    try { v192 = v191.slice(v184, v184); } catch (e) {}
FuzzerInjectionPoint(215);
    try { v192.slice(v18, C65); } catch (e) {}
FuzzerInjectionPoint(216);
    const v195 = new DataView(v191);
FuzzerInjectionPoint(217);
    let v196;
FuzzerInjectionPoint(218);
    try { v196 = v195.setUint8(v39, DataView); } catch (e) {}
FuzzerInjectionPoint(219);
    v196 ?? v196;
FuzzerInjectionPoint(220);
}