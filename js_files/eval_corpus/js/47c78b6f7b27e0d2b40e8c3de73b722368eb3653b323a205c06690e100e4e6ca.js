
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #b;

    ["4"];

    536870888 = "4";

    static {
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            const v6 = v5.exports;
FuzzerInjectionPoint(14);
            v6.f = v6;
FuzzerInjectionPoint(15);
        } catch(e7) {
FuzzerInjectionPoint(16);
            e7.stack;

        }
FuzzerInjectionPoint(18);
    }

    toString(a10, a11) {

        function f12(a13, a14, a15) {

            a15[a13] ||= a13;
FuzzerInjectionPoint(22);
            return "bigint";
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f12(this, "function", "4");
FuzzerInjectionPoint(25);
        super["function"] = a11;
FuzzerInjectionPoint(26);
        return "bigint";
FuzzerInjectionPoint(27);
    }

    static #h = "bigint";

    b = "bigint";

    static #c;

    #f;

}
FuzzerInjectionPoint(33);
new C3();
FuzzerInjectionPoint(34);
new C3();

new C3();
FuzzerInjectionPoint(36);
new Int16Array(5);
FuzzerInjectionPoint(37);
new Uint8ClampedArray(107);
FuzzerInjectionPoint(38);
new Float32Array(3288);

function f29() {

}
FuzzerInjectionPoint(41);
function f30() {
FuzzerInjectionPoint(42);
    const v38 = {

        [f29]() {
FuzzerInjectionPoint(44);
            this - this;
FuzzerInjectionPoint(45);
            return this;
FuzzerInjectionPoint(46);
        },

        set a(a34) {
FuzzerInjectionPoint(48);
            super[a34] = a34;
FuzzerInjectionPoint(49);
        },

        p() {
FuzzerInjectionPoint(51);
            this[1123];
FuzzerInjectionPoint(52);
            super.a = f29;
FuzzerInjectionPoint(53);
            this[2];
FuzzerInjectionPoint(54);
            return f29;
FuzzerInjectionPoint(55);
        },

    };
FuzzerInjectionPoint(57);
    return v38;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
let v39 = f30();
FuzzerInjectionPoint(60);
const v40 = f30();
FuzzerInjectionPoint(61);
const v41 = f30();
FuzzerInjectionPoint(62);
function F42(a44, a45) {
FuzzerInjectionPoint(63);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
    this.g = a44;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
const v46 = new F42(v39, v39);
FuzzerInjectionPoint(67);
let v47 = new F42(v39, v40);
FuzzerInjectionPoint(68);
let v48 = new F42(v40, v39);
FuzzerInjectionPoint(69);
class C49 extends F42 {

    [v41] = v46;

    static get h() {
FuzzerInjectionPoint(72);
        v48 ??= v48;
FuzzerInjectionPoint(73);
        v39 = this;
FuzzerInjectionPoint(74);
        return this;

    }

    constructor(a52, a53) {
FuzzerInjectionPoint(77);
        function F55(a57) {
FuzzerInjectionPoint(78);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(79);
        }
FuzzerInjectionPoint(80);
        (65535n !== F55).constructor;

        super(v39, v39);
FuzzerInjectionPoint(82);
        let v62 = typeof f30 === "number";
FuzzerInjectionPoint(83);
        ({"c":v62,"e":v62,"length":v47,...v62} = "number");
FuzzerInjectionPoint(84);
        super[this];
FuzzerInjectionPoint(85);
    }

}
FuzzerInjectionPoint(87);
const v64 = new C49(v46, v48);
FuzzerInjectionPoint(88);
const v65 = new C49(v64, v64);
FuzzerInjectionPoint(89);
new C49(v48, v65);
FuzzerInjectionPoint(90);
function F67() {
FuzzerInjectionPoint(91);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(92);
    this.g = -256;
FuzzerInjectionPoint(93);
}

const v70 = new F67();
FuzzerInjectionPoint(95);
new F67();

const v72 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(97);
v72.dotAll = v72;
FuzzerInjectionPoint(98);
f30(v41, v47, f30, v65);
FuzzerInjectionPoint(99);
const v82 = {

    apply: f29,

    construct: f30,

    defineProperty: f29,

    deleteProperty: f30,

    get: f29,

    getOwnPropertyDescriptor: f30,

    getPrototypeOf: f30,

    has: f30,

    isExtensible: f29,

    p(a75, a76) {
FuzzerInjectionPoint(110);
        const v79 = new Proxy(f29, {});
FuzzerInjectionPoint(111);
        v79.arguments = v79;
FuzzerInjectionPoint(112);
        const t2 = "4";
FuzzerInjectionPoint(113);
        delete t2?.length;
FuzzerInjectionPoint(114);
        let v81 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(115);
        return v81;
FuzzerInjectionPoint(116);
    },

    set: f29,

};
FuzzerInjectionPoint(119);
const v84 = new Float64Array(5);
FuzzerInjectionPoint(120);
v84?.findLastIndex;
FuzzerInjectionPoint(121);
let v87 = 65536;
FuzzerInjectionPoint(122);
function f88() {
FuzzerInjectionPoint(123);
    const v92 = {

        get b() {
FuzzerInjectionPoint(125);
        },

        d: 0.49564533636201014,

        get f() {
FuzzerInjectionPoint(128);
            ({"buffer":Float32Array,"byteLength":v87,} = Float32Array);
FuzzerInjectionPoint(129);
        },

    };
FuzzerInjectionPoint(131);
    return f88;
FuzzerInjectionPoint(132);
}
FuzzerInjectionPoint(133);
const v93 = f88();
FuzzerInjectionPoint(134);
const v95 = new Proxy(v72, v82);
FuzzerInjectionPoint(135);
/((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(136);
const v97 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(137);
v97.dotAll = v97;
FuzzerInjectionPoint(138);
const v98 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(139);
v98.d = v98;
FuzzerInjectionPoint(140);
/[[\0]]/mvs;
FuzzerInjectionPoint(141);
const v100 = /Ka?/mvi;
FuzzerInjectionPoint(142);
v100.sticky = v100;
FuzzerInjectionPoint(143);
256 / 256;
FuzzerInjectionPoint(144);
new Uint32Array([536870912,4]);
FuzzerInjectionPoint(145);
v93();
FuzzerInjectionPoint(146);
gc({});
FuzzerInjectionPoint(147);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(148);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(149);
const v111 = new Int8Array(256);
FuzzerInjectionPoint(150);
v111[95] = v111;
FuzzerInjectionPoint(151);
try { new Uint32Array(3127, v70, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(152);
const v115 = new Uint32Array(3127);
FuzzerInjectionPoint(153);
const v117 = 2455 % 2455;
FuzzerInjectionPoint(154);
v117 - v117;
FuzzerInjectionPoint(155);
const v120 = new BigInt64Array(2455);
FuzzerInjectionPoint(156);
function f121() {
FuzzerInjectionPoint(157);
    return v115;
FuzzerInjectionPoint(158);
}
FuzzerInjectionPoint(159);
function f122(a123, a124, a125, a126) {
FuzzerInjectionPoint(160);
    a123 << a123;
FuzzerInjectionPoint(161);
    a125[1992];
FuzzerInjectionPoint(162);
    const v129 = a123 + a123;
FuzzerInjectionPoint(163);
    v129 / v129;
FuzzerInjectionPoint(164);
    const v131 = a124 >= a124;
FuzzerInjectionPoint(165);
    v131 && v131;
FuzzerInjectionPoint(166);
    let v133 = a125[127];
FuzzerInjectionPoint(167);
    v133++;
FuzzerInjectionPoint(168);
    const v159 = {

        n(a136, a137, a138) {
FuzzerInjectionPoint(170);
            v40.__proto__ = a125;
FuzzerInjectionPoint(171);
            return 2455;
FuzzerInjectionPoint(172);
        },

        get g() {
FuzzerInjectionPoint(174);
            const v143 = 3 || 3;
FuzzerInjectionPoint(175);
            !this;
FuzzerInjectionPoint(176);
            Math.sqrt(f121);
FuzzerInjectionPoint(177);
            6 >>> 3;
FuzzerInjectionPoint(178);
            Math.log(6);
FuzzerInjectionPoint(179);
            return v143 || v143;
FuzzerInjectionPoint(180);
        },

        get g() {
FuzzerInjectionPoint(182);
            const v153 = 3 || 3;
FuzzerInjectionPoint(183);
            !this;
FuzzerInjectionPoint(184);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(185);
            6 >>> 3;
FuzzerInjectionPoint(186);
            Math.log(6);
FuzzerInjectionPoint(187);
            return v153 || v153;
FuzzerInjectionPoint(188);
        },

    };
FuzzerInjectionPoint(190);
    v159.g = v159;
FuzzerInjectionPoint(191);
    class C161 {

        static [42222];

    }
FuzzerInjectionPoint(194);
    Date();
FuzzerInjectionPoint(195);
    const v168 = new SharedArrayBuffer(6, { maxByteLength: 233 });
FuzzerInjectionPoint(196);
    new Uint16Array(v168);
FuzzerInjectionPoint(197);
    v159.c = v159;
FuzzerInjectionPoint(198);
    return v159;
FuzzerInjectionPoint(199);
}
FuzzerInjectionPoint(200);
class C171 extends f30 {

    static #c = v47;

    3149 = 256;

    static #d = v95;

}
FuzzerInjectionPoint(205);
new C171();
FuzzerInjectionPoint(206);
let v173 = f122(256, 256, v120, v115);
FuzzerInjectionPoint(207);
new Uint32Array(2444);
FuzzerInjectionPoint(208);
class C178 {

    static {
FuzzerInjectionPoint(210);
        try {
FuzzerInjectionPoint(211);
            super.reduce();
FuzzerInjectionPoint(212);
        } catch(e181) {
FuzzerInjectionPoint(213);
        }
FuzzerInjectionPoint(214);
    }

    static #f = -74080498;

}
FuzzerInjectionPoint(217);
f122(2455, 3127, BigInt64Array, v173);
FuzzerInjectionPoint(218);
const v183 = f122(3127, 256, f122, 2455);
FuzzerInjectionPoint(219);
v183.g = v183;
FuzzerInjectionPoint(220);
const v184 = f121();
FuzzerInjectionPoint(221);
let v185;
FuzzerInjectionPoint(222);
try { v185 = v184.reverse(); } catch (e) {}
FuzzerInjectionPoint(223);
const v186 = v185?.findLastIndex;
FuzzerInjectionPoint(224);
try { new v186(v72); } catch (e) {}
FuzzerInjectionPoint(225);
class C191 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(229);
        this != this;
FuzzerInjectionPoint(230);
    }

}
FuzzerInjectionPoint(232);
class C198 extends C191 {

    [C191] = C191;

    ["a"] = "a";

    static 16;

    static #d;

    [C191];

}
FuzzerInjectionPoint(239);
const v199 = new C198();
FuzzerInjectionPoint(240);
const v209 = {

    ..."268435456",

    c: v199,

    ..."268435456",

    ..."a",

    h: "268435456",

    e: C191,

    68: C191,

    [C198]: "b",

    ["a"](a201, a202, a203, a204) {
FuzzerInjectionPoint(250);
        function f205(a206, a207, a208) {
FuzzerInjectionPoint(251);
        }
FuzzerInjectionPoint(252);
    },

};
FuzzerInjectionPoint(254);
%PrepareFunctionForOptimization(f121);
FuzzerInjectionPoint(255);
const v210 = f121();
FuzzerInjectionPoint(256);
try { v210.reverse(); } catch (e) {}
FuzzerInjectionPoint(257);
const v212 = f121();
FuzzerInjectionPoint(258);
%OptimizeMaglevOnNextCall(f121);
FuzzerInjectionPoint(259);
let v213 = f121();
FuzzerInjectionPoint(260);
[v173,v213,...BigInt64Array] = v184;
FuzzerInjectionPoint(261);
new Uint32Array(v212, 2455, v213);
FuzzerInjectionPoint(262);
new Date();