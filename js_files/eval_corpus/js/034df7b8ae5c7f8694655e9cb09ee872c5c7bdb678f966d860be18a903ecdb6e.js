
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v11 = {

        [f0]() {
FuzzerInjectionPoint(6);
            this - this;
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

        set a(a5) {
FuzzerInjectionPoint(10);
            super[a5] = a5;
FuzzerInjectionPoint(11);
        },

        p() {
FuzzerInjectionPoint(13);
            this[1123];
FuzzerInjectionPoint(14);
            super.a = f0;
FuzzerInjectionPoint(15);
            this[2];
FuzzerInjectionPoint(16);
            try {
FuzzerInjectionPoint(17);
                f0();
FuzzerInjectionPoint(18);
            } catch(e10) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return f0;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return v11;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
let v12 = f1();
FuzzerInjectionPoint(26);
const v13 = f1();
FuzzerInjectionPoint(27);
v13.c = f1;
FuzzerInjectionPoint(28);
v12[0] = f0;
FuzzerInjectionPoint(29);
v12 = f1();
FuzzerInjectionPoint(30);
new Uint8Array(249);
FuzzerInjectionPoint(31);
new Float32Array(4);
FuzzerInjectionPoint(32);
const v23 = new BigInt64Array(1);
FuzzerInjectionPoint(33);
const v24 = f1();
FuzzerInjectionPoint(34);
function F25(a27, a28) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    this.g = a27;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
const v29 = new F25(v12, v12);
FuzzerInjectionPoint(39);
let v30 = new F25(v12, v13);
FuzzerInjectionPoint(40);
let v31 = new F25(v13, v12);
FuzzerInjectionPoint(41);
class C32 extends F25 {

    [v24] = v29;

    static get h() {
FuzzerInjectionPoint(44);
        v31 ??= v31;
FuzzerInjectionPoint(45);
        v12 = this;
FuzzerInjectionPoint(46);
        return this;
FuzzerInjectionPoint(47);
    }

    constructor(a35, a36) {
FuzzerInjectionPoint(49);
        function F38(a40) {
FuzzerInjectionPoint(50);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        (65535n !== F38).constructor;
FuzzerInjectionPoint(53);
        super(v12, v12);
FuzzerInjectionPoint(54);
        let v45 = typeof f1 === "number";
FuzzerInjectionPoint(55);
        ({"c":v45,"e":v45,"length":v30,...v45} = "number");
FuzzerInjectionPoint(56);
        super[this];
FuzzerInjectionPoint(57);
    }

}
FuzzerInjectionPoint(59);
const v47 = new C32(v29, v31);
FuzzerInjectionPoint(60);
const v48 = new C32(v47, v47);
FuzzerInjectionPoint(61);
const v49 = new C32(v31, v48);
FuzzerInjectionPoint(62);
function F50() {
FuzzerInjectionPoint(63);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
    this.g = -256;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
const v53 = new F50();
FuzzerInjectionPoint(67);
new F50();
FuzzerInjectionPoint(68);
new F50();
FuzzerInjectionPoint(69);
const v56 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(70);
v56.dotAll = v56;
FuzzerInjectionPoint(71);
f1(v24, v30, f1, v48);
FuzzerInjectionPoint(72);
const v58 = {

    apply: f0,

    construct: f1,

    defineProperty: f0,

    deleteProperty: f1,

    get: f0,

    getOwnPropertyDescriptor: f1,

    getPrototypeOf: f1,

    has: f1,

    isExtensible: f0,

    set: f0,

};
FuzzerInjectionPoint(84);
const v60 = new Proxy(v56, v58);
FuzzerInjectionPoint(85);
/((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(86);
const v62 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(87);
v49[7] = 249;
FuzzerInjectionPoint(88);
647.1992051780899 || f0;
FuzzerInjectionPoint(89);
v23 % 647.1992051780899;
FuzzerInjectionPoint(90);
Math.cbrt(v23);
FuzzerInjectionPoint(91);
v62.dotAll = v62;
FuzzerInjectionPoint(92);
const v69 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(93);
v69.d = v69;
FuzzerInjectionPoint(94);
/[[\0]]/mvs;
FuzzerInjectionPoint(95);
const v71 = /Ka?/mvi;
FuzzerInjectionPoint(96);
v71.sticky = v71;
FuzzerInjectionPoint(97);
256 / 256;
FuzzerInjectionPoint(98);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(99);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(100);
const v75 = new Int8Array(256);
FuzzerInjectionPoint(101);
v75[95] = v75;
FuzzerInjectionPoint(102);
try { new Uint32Array(3127, v53, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(103);
const v79 = new Uint32Array(3127);
FuzzerInjectionPoint(104);
const v81 = 2455 % 2455;
FuzzerInjectionPoint(105);
v81 - v81;
FuzzerInjectionPoint(106);
const v84 = new BigInt64Array(2455);
FuzzerInjectionPoint(107);
function f85() {
FuzzerInjectionPoint(108);
    return v79;
FuzzerInjectionPoint(109);
}
FuzzerInjectionPoint(110);
function f86(a87, a88, a89, a90) {
FuzzerInjectionPoint(111);
    a87 << a87;
FuzzerInjectionPoint(112);
    a89[1992];
FuzzerInjectionPoint(113);
    const v93 = a87 + a87;
FuzzerInjectionPoint(114);
    v93 / v93;
FuzzerInjectionPoint(115);
    const v95 = a88 >= a88;
FuzzerInjectionPoint(116);
    v95 && v95;
FuzzerInjectionPoint(117);
    let v97 = a89[127];
FuzzerInjectionPoint(118);
    v97++;
FuzzerInjectionPoint(119);
    const v123 = {

        n(a100, a101, a102) {
FuzzerInjectionPoint(121);
            v13.__proto__ = a89;
FuzzerInjectionPoint(122);
            return 2455;
FuzzerInjectionPoint(123);
        },

        get g() {
FuzzerInjectionPoint(125);
            const v107 = 3 || 3;
FuzzerInjectionPoint(126);
            !this;
FuzzerInjectionPoint(127);
            Math.sqrt(f85);
FuzzerInjectionPoint(128);
            6 >>> 3;
FuzzerInjectionPoint(129);
            Math.log(6);
FuzzerInjectionPoint(130);
            return v107 || v107;
FuzzerInjectionPoint(131);
        },

        get g() {
FuzzerInjectionPoint(133);
            const v117 = 3 || 3;
FuzzerInjectionPoint(134);
            !this;
FuzzerInjectionPoint(135);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(136);
            6 >>> 3;
FuzzerInjectionPoint(137);
            Math.log(6);
FuzzerInjectionPoint(138);
            return v117 || v117;
FuzzerInjectionPoint(139);
        },

    };
FuzzerInjectionPoint(141);
    v123.g = v123;
FuzzerInjectionPoint(142);
    class C125 {

        static [42222];

    }
FuzzerInjectionPoint(145);
    Date();
FuzzerInjectionPoint(146);
    const v132 = new SharedArrayBuffer(6, { maxByteLength: 233 });
FuzzerInjectionPoint(147);
    new Uint16Array(v132);
FuzzerInjectionPoint(148);
    v123.c = v123;
FuzzerInjectionPoint(149);
    return v123;
FuzzerInjectionPoint(150);
}
FuzzerInjectionPoint(151);
class C135 extends f1 {

    static #c = v30;

    3149 = 256;

    static #d = v60;

}
FuzzerInjectionPoint(156);
new C135();
FuzzerInjectionPoint(157);
new C135();
FuzzerInjectionPoint(158);
new C135();
FuzzerInjectionPoint(159);
let v139 = f86(256, 256, v84, v79);
FuzzerInjectionPoint(160);
f86(2455, 3127, BigInt64Array, v139);
FuzzerInjectionPoint(161);
const v141 = f86(3127, 256, f86, 2455);
FuzzerInjectionPoint(162);
v141.g = v141;
FuzzerInjectionPoint(163);
const v142 = f85();
FuzzerInjectionPoint(164);
let v143;
FuzzerInjectionPoint(165);
try { v143 = v142.reverse(); } catch (e) {}
FuzzerInjectionPoint(166);
const v144 = v143?.findLastIndex;
FuzzerInjectionPoint(167);
try { new v144(v56); } catch (e) {}
FuzzerInjectionPoint(168);
%PrepareFunctionForOptimization(f85);
FuzzerInjectionPoint(169);
const v146 = f85();
FuzzerInjectionPoint(170);
let v147;
FuzzerInjectionPoint(171);
try { v147 = v146.reverse(); } catch (e) {}
FuzzerInjectionPoint(172);
const v148 = f85();
FuzzerInjectionPoint(173);
%OptimizeMaglevOnNextCall(f85);
FuzzerInjectionPoint(174);
let v149 = f85();
FuzzerInjectionPoint(175);
[v139,v149,...BigInt64Array] = v142;
FuzzerInjectionPoint(176);
v12[3127] = v49;
FuzzerInjectionPoint(177);
v69 >> 256;
FuzzerInjectionPoint(178);
let v153 = 1000000000000.0;
FuzzerInjectionPoint(179);
const v154 = --v153;
FuzzerInjectionPoint(180);
Math.sign(v147);
FuzzerInjectionPoint(181);
Math.acos(v153);
FuzzerInjectionPoint(182);
v154 * v154;
FuzzerInjectionPoint(183);
v147 | v153;
FuzzerInjectionPoint(184);
Math.sinh(v147);
FuzzerInjectionPoint(185);
new Uint32Array(v148, 2455, v149);
FuzzerInjectionPoint(186);
new Date();