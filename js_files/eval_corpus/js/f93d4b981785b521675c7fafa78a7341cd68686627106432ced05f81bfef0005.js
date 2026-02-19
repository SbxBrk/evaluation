
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint32Array(129);
FuzzerInjectionPoint(2);
new Int32Array(76);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(8);
FuzzerInjectionPoint(4);
function f14() {
FuzzerInjectionPoint(5);
    let v16;
FuzzerInjectionPoint(6);
    try { v16 = Uint8Array.call(Uint8Array, Uint8Array, 548087482, 1000); } catch (e) {}
FuzzerInjectionPoint(7);
    const v18 = (v16 ?? 1000).name;
FuzzerInjectionPoint(8);
    try { v18.replace(548087482, 548087482); } catch (e) {}
FuzzerInjectionPoint(9);
    return Uint8Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f14();
FuzzerInjectionPoint(12);
const v21 = f14();
FuzzerInjectionPoint(13);
new Int8Array(6);
FuzzerInjectionPoint(14);
new Int32Array(127);
FuzzerInjectionPoint(15);
const v28 = { d: -39898 };
FuzzerInjectionPoint(16);
const v29 = { ...v28 };
FuzzerInjectionPoint(17);
v29.d = v29;
FuzzerInjectionPoint(18);
function f31(a32) {
FuzzerInjectionPoint(19);
    return a32;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function f33() {
FuzzerInjectionPoint(22);
    Int32Array.d = Int32Array;
FuzzerInjectionPoint(23);
    return f33;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(26);
function F36() {
FuzzerInjectionPoint(27);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
    function f38(a39) {
FuzzerInjectionPoint(29);
        return f38;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f38 });
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
new Float32Array(191);
FuzzerInjectionPoint(34);
class C47 {

    static [1000.0];

    #valueOf(a49) {
FuzzerInjectionPoint(37);
        return 9007199254740992;
FuzzerInjectionPoint(38);
    }

    constructor(a54, a55) {
FuzzerInjectionPoint(40);
        a54 & a54;
FuzzerInjectionPoint(41);
        this.f = a55;
FuzzerInjectionPoint(42);
        try { new a54(a54, -388987.5478325635, this, a55); } catch (e) {}
FuzzerInjectionPoint(43);
        let v58;
FuzzerInjectionPoint(44);
        try { v58 = new a55(); } catch (e) {}
FuzzerInjectionPoint(45);
        let v59;
FuzzerInjectionPoint(46);
        try { v59 = v58.find(a55, a54, v58, this); } catch (e) {}
FuzzerInjectionPoint(47);
        v59 ?? v59;
FuzzerInjectionPoint(48);
        let v61 = v59 && -388987.5478325635;
FuzzerInjectionPoint(49);
        class C62 {

            static #m(a64) {
FuzzerInjectionPoint(51);
            }

            constructor(a66, a67) {
FuzzerInjectionPoint(53);
                this.#m();
FuzzerInjectionPoint(54);
            }

        }
FuzzerInjectionPoint(56);
        ({"f":v61,} = a54);
FuzzerInjectionPoint(57);
        super[v58] = a54;
FuzzerInjectionPoint(58);
    }

}
FuzzerInjectionPoint(60);
C47[1000] = C47;
FuzzerInjectionPoint(61);
const v69 = new C47(-388987.5478325635, -9007199254740990);
FuzzerInjectionPoint(62);
const v70 = new C47(v69, 1000.0);
FuzzerInjectionPoint(63);
const v71 = new C47(v70, 1000.0);
FuzzerInjectionPoint(64);
v71.h = v71;
FuzzerInjectionPoint(65);
const v74 = new Uint16Array(3);
FuzzerInjectionPoint(66);
new Uint32Array(v74);
FuzzerInjectionPoint(67);
const v77 = /(?=)/mvy;
FuzzerInjectionPoint(68);
/oWa\D(\c~)/dsgi;
FuzzerInjectionPoint(69);
const v79 = /La{0,1}?/dvs;
FuzzerInjectionPoint(70);
function f81() {
FuzzerInjectionPoint(71);
    return f81;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
function f82() {
FuzzerInjectionPoint(74);
    function f84() {
FuzzerInjectionPoint(75);
        const v85 = [536870912,4];
FuzzerInjectionPoint(76);
        Math.exp(Int32Array);
FuzzerInjectionPoint(77);
        Math.log2(v85);
FuzzerInjectionPoint(78);
        return f84;
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    f84();
FuzzerInjectionPoint(81);
    f84();
FuzzerInjectionPoint(82);
    %OptimizeMaglevOnNextCall(f84);
FuzzerInjectionPoint(83);
    f84();
FuzzerInjectionPoint(84);
    return f82;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
f82();
FuzzerInjectionPoint(87);
const v95 = new Set([f81]);
FuzzerInjectionPoint(88);
const t87 = [13n,8,6];
FuzzerInjectionPoint(89);
delete t87[3];
FuzzerInjectionPoint(90);
v79.sticky;
FuzzerInjectionPoint(91);
for (let v100 = 0; v100 < 100; v100++) {
FuzzerInjectionPoint(92);
    f14();
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
13n ^ 13n;
FuzzerInjectionPoint(95);
~-1464590951n;
FuzzerInjectionPoint(96);
try { new BigInt64Array(BigInt64Array, BigInt64Array, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(97);
new BigInt64Array(0);
FuzzerInjectionPoint(98);
try { new BigInt64Array(-9007199254740990, v69, C47); } catch (e) {}
FuzzerInjectionPoint(99);
const v112 = new BigInt64Array(255);
FuzzerInjectionPoint(100);
let v113;
FuzzerInjectionPoint(101);
try { v113 = v112.join(v70); } catch (e) {}
FuzzerInjectionPoint(102);
class C116 {

}
FuzzerInjectionPoint(104);
v113.__proto__ = v112;
FuzzerInjectionPoint(105);
const v119 = Symbol.iterator;
FuzzerInjectionPoint(106);
const v128 = {

    [v119]() {
FuzzerInjectionPoint(108);
        let v121 = 10;
FuzzerInjectionPoint(109);
        const v127 = {

            next() {
FuzzerInjectionPoint(111);
                v121--;
FuzzerInjectionPoint(112);
                const v125 = v121 == 0;
FuzzerInjectionPoint(113);
                return { done: v125, value: v121 };
FuzzerInjectionPoint(114);
            },

        };
FuzzerInjectionPoint(116);
        return v127;
FuzzerInjectionPoint(117);
    },

};
FuzzerInjectionPoint(119);
const v130 = new Date();
FuzzerInjectionPoint(120);
v130.setFullYear("IQpF4", C116, C116);
FuzzerInjectionPoint(121);
new BigInt64Array(3294);
FuzzerInjectionPoint(122);
const v133 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(123);
class C135 extends WeakSet {

    #c;

    d = v71;

    static [Uint16Array] = v21;

    static [Uint32Array];

    static #f = v29;

}
FuzzerInjectionPoint(130);
const v137 = new Float64Array();
FuzzerInjectionPoint(131);
const v141 = 536870889n + 536870889n;
FuzzerInjectionPoint(132);
const v142 = v28?.entries;
FuzzerInjectionPoint(133);
try { new v142(Uint32Array, v141, 257, v142, v137); } catch (e) {}
FuzzerInjectionPoint(134);
const v144 = [52039,554392456];
FuzzerInjectionPoint(135);
([[4,-61572,9,1957989437,1073741824,128,-2]])[0];
FuzzerInjectionPoint(136);
/\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.compile(-4.0);
FuzzerInjectionPoint(137);
function F151(a153, a154) {
FuzzerInjectionPoint(138);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(139);
    const v155 = this?.__lookupSetter__;
FuzzerInjectionPoint(140);
    return {};
FuzzerInjectionPoint(141);
    new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(142);
    try { new v155(this); } catch (e) {}
FuzzerInjectionPoint(143);
    a153[1];
FuzzerInjectionPoint(144);
    a154.arguments[1];
FuzzerInjectionPoint(145);
}
FuzzerInjectionPoint(146);
const v163 = new F151(v133, F151);
FuzzerInjectionPoint(147);
v163.length;
FuzzerInjectionPoint(148);
const v166 = new Int8Array(v144);
FuzzerInjectionPoint(149);
0 - 0;
FuzzerInjectionPoint(150);
class C174 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(154);
        this != this;
FuzzerInjectionPoint(155);
        const v179 = new Uint16Array(10);
FuzzerInjectionPoint(156);
        new Uint32Array(128);
FuzzerInjectionPoint(157);
        const v184 = {};
FuzzerInjectionPoint(158);
        const v188 = {

            [Uint32Array]: 268435441n,

            set a(a187) {
FuzzerInjectionPoint(161);
            },

            2680592232: v179,

        };
FuzzerInjectionPoint(164);
        new BigUint64Array(16);
FuzzerInjectionPoint(165);
        return "d";
FuzzerInjectionPoint(166);
    }

    constructor(a191, a192) {
FuzzerInjectionPoint(168);
        class C194 {

            o(a196) {
FuzzerInjectionPoint(170);
                function f197() {
FuzzerInjectionPoint(171);
                    return a196;
FuzzerInjectionPoint(172);
                }
FuzzerInjectionPoint(173);
                Object.defineProperty(this, Symbol.toPrimitive, { value: f197 });
FuzzerInjectionPoint(174);
                const t173 = "name";
FuzzerInjectionPoint(175);
                t173[this] **= a196;
FuzzerInjectionPoint(176);
            }

        }
FuzzerInjectionPoint(178);
        const v200 = new C194();
FuzzerInjectionPoint(179);
        try { v200.o(a191); } catch (e) {}
FuzzerInjectionPoint(180);
    }

}
FuzzerInjectionPoint(182);
const v202 = new C174();
FuzzerInjectionPoint(183);
let v203 = new C174();
FuzzerInjectionPoint(184);
const v204 = new C174();
FuzzerInjectionPoint(185);
const v208 = Math.cos(-8.667501055480269);
FuzzerInjectionPoint(186);
class C211 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}
FuzzerInjectionPoint(192);
C211.b = C211;
FuzzerInjectionPoint(193);
const v212 = new C211();
FuzzerInjectionPoint(194);
const v213 = {

    [C211]: v208,

    [v208]: "1073741823",

    ...v212,

    ...v208,

    2147483649: v208,

    a: WeakMap,

    f: v208,

    b: v208,

};
FuzzerInjectionPoint(204);
new F36(v213, Uint32Array, [-58284,14,-1073741824,7947,-1,255]);
FuzzerInjectionPoint(205);
class C216 extends C174 {

    static #valueOf(a218, a219) {
FuzzerInjectionPoint(207);
        v203 = C174;
FuzzerInjectionPoint(208);
        ("string").constructor;
FuzzerInjectionPoint(209);
        class C222 {

        }
FuzzerInjectionPoint(211);
        class C223 extends C222 {

        }
FuzzerInjectionPoint(213);
        const v224 = { e: C223 };
FuzzerInjectionPoint(214);
        super[v203] = v204;
FuzzerInjectionPoint(215);
        ("b")[a219];
FuzzerInjectionPoint(216);
        const v226 = typeof this;
FuzzerInjectionPoint(217);
        function f228() {
FuzzerInjectionPoint(218);
            const v229 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(219);
            for (let v230 = 0; v230 < 5; v230++) {
FuzzerInjectionPoint(220);
                [v229,v144,v229];
FuzzerInjectionPoint(221);
            }
FuzzerInjectionPoint(222);
            return v144;
FuzzerInjectionPoint(223);
        }
FuzzerInjectionPoint(224);
        v226 === "undefined";
FuzzerInjectionPoint(225);
        return "b";
FuzzerInjectionPoint(226);
    }

    [v202] = v202;

    static ["d"];

    ["a"] = "a";

    static 16;

    static #d;

    [v203];

}
FuzzerInjectionPoint(234);
const v233 = new C216();
FuzzerInjectionPoint(235);
const v234 = new C216();
FuzzerInjectionPoint(236);
const v263 = {

    ...v95,

    c: v234,

    e: v234,

    __proto__: C174,

    [v95]: C174,

    ...BigInt64Array,

    type: "b",

    m(a236, a237, a238, a239) {
FuzzerInjectionPoint(245);
        v77 ^ a236;
FuzzerInjectionPoint(246);
        F36(BigInt64Array, C135);
FuzzerInjectionPoint(247);
        let v242 = 0;
FuzzerInjectionPoint(248);
        v242 < 10;
FuzzerInjectionPoint(249);
        -9007199254740990 * -9007199254740990;
FuzzerInjectionPoint(250);
        -(-8);
FuzzerInjectionPoint(251);
        Math.fround();
FuzzerInjectionPoint(252);
        v242++;
FuzzerInjectionPoint(253);
        return v77;
FuzzerInjectionPoint(254);
    },

    ["a"](a252, a253, a254, a255) {
FuzzerInjectionPoint(256);
        const v256 = (a257, a258, a259) => {
FuzzerInjectionPoint(257);
            return a252;
FuzzerInjectionPoint(258);
        };
FuzzerInjectionPoint(259);
        try { a252(); } catch (e) {}
FuzzerInjectionPoint(260);
        a255 = this;
FuzzerInjectionPoint(261);
        super[v233];
FuzzerInjectionPoint(262);
        /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(263);
    },

};
FuzzerInjectionPoint(265);
const v264 = new BigInt64Array();
FuzzerInjectionPoint(266);
try { v264.toString(); } catch (e) {}
FuzzerInjectionPoint(267);
let v266;
FuzzerInjectionPoint(268);
try { v266 = v264.fill(v163); } catch (e) {}
FuzzerInjectionPoint(269);
v266 ?? v266;
FuzzerInjectionPoint(270);
function f269() {
FuzzerInjectionPoint(271);
    return v166;
FuzzerInjectionPoint(272);
}
FuzzerInjectionPoint(273);
function f270(a271, a272, a273) {
FuzzerInjectionPoint(274);
    return a271;
FuzzerInjectionPoint(275);
}
FuzzerInjectionPoint(276);
const v275 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x31, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x32, 0x37, 0x30, 0x00, 0x00, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x32, 0x36,

    0x39, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

    0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

    0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

    0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01,

    0x01, 0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v270: f270,

    import_1_v269: f269,

} });
FuzzerInjectionPoint(294);
class C278 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}