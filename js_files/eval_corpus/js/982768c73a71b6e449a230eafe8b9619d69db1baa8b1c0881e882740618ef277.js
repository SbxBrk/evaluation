
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v9 = {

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
            return f0;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
let v10 = f1();
FuzzerInjectionPoint(22);
const v11 = f1();
FuzzerInjectionPoint(23);
const v12 = f1();
FuzzerInjectionPoint(24);
function F13(a15, a16) {
FuzzerInjectionPoint(25);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
    this.g = a15;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v17 = new F13(v10, v10);
FuzzerInjectionPoint(29);
let v18 = new F13(v10, v11);
FuzzerInjectionPoint(30);
let v19 = new F13(v11, v10);
FuzzerInjectionPoint(31);
class C20 extends F13 {

    [v12] = v17;

    static get h() {
FuzzerInjectionPoint(34);
        v19 ??= v19;
FuzzerInjectionPoint(35);
        v10 = this;
FuzzerInjectionPoint(36);
        return this;
FuzzerInjectionPoint(37);
    }

    constructor(a23, a24) {
FuzzerInjectionPoint(39);
        function F26(a28) {
FuzzerInjectionPoint(40);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        (65535n !== F26).constructor;
FuzzerInjectionPoint(43);
        super(v10, v10);
FuzzerInjectionPoint(44);
        let v33 = typeof f1 === "number";
FuzzerInjectionPoint(45);
        ({"c":v33,"e":v33,"length":v18,...v33} = "number");
FuzzerInjectionPoint(46);
        super[this];
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
const v35 = new C20(v17, v19);
FuzzerInjectionPoint(50);
const v36 = new C20(v35, v35);
FuzzerInjectionPoint(51);
new C20(v19, v36);
FuzzerInjectionPoint(52);
function F38() {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
    this.g = -256;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v41 = new F38();
FuzzerInjectionPoint(57);
new F38();
FuzzerInjectionPoint(58);
const v43 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(59);
v43.dotAll = v43;
FuzzerInjectionPoint(60);
f1(v12, v18, f1, v36);
FuzzerInjectionPoint(61);
const v45 = {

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
FuzzerInjectionPoint(73);
const v47 = new Proxy(v43, v45);
FuzzerInjectionPoint(74);
/((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(75);
const v49 = /H(?=)a+b|c/mvsi;
FuzzerInjectionPoint(76);
v49.dotAll = v49;
FuzzerInjectionPoint(77);
const v50 = /FOZ[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]/mvsg;
FuzzerInjectionPoint(78);
v50.d = v50;
FuzzerInjectionPoint(79);
/[[\0]]/mvs;
FuzzerInjectionPoint(80);
const v52 = /Ka?/mvi;
FuzzerInjectionPoint(81);
v52.sticky = v52;
FuzzerInjectionPoint(82);
256 / 256;
FuzzerInjectionPoint(83);
Int8Array.e = Int8Array;
FuzzerInjectionPoint(84);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(85);
const v56 = new Int8Array(256);
FuzzerInjectionPoint(86);
v56[95] = v56;
FuzzerInjectionPoint(87);
try { new Uint32Array(3127, v41, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(88);
const v60 = new Uint32Array(3127);
FuzzerInjectionPoint(89);
const v62 = 2455 % 2455;
FuzzerInjectionPoint(90);
v62 - v62;
FuzzerInjectionPoint(91);
const v65 = new BigInt64Array(2455);
FuzzerInjectionPoint(92);
function f66() {
FuzzerInjectionPoint(93);
    return v60;
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
function f67(a68, a69, a70, a71) {
FuzzerInjectionPoint(96);
    a68 << a68;
FuzzerInjectionPoint(97);
    a70[1992];
FuzzerInjectionPoint(98);
    const v74 = a68 + a68;
FuzzerInjectionPoint(99);
    v74 / v74;
FuzzerInjectionPoint(100);
    const v76 = a69 >= a69;
FuzzerInjectionPoint(101);
    v76 && v76;
FuzzerInjectionPoint(102);
    let v78 = a70[127];
FuzzerInjectionPoint(103);
    v78++;
FuzzerInjectionPoint(104);
    const v104 = {

        n(a81, a82, a83) {
FuzzerInjectionPoint(106);
            v11.__proto__ = a70;
FuzzerInjectionPoint(107);
            return 2455;
FuzzerInjectionPoint(108);
        },

        get g() {
FuzzerInjectionPoint(110);
            const v88 = 3 || 3;
FuzzerInjectionPoint(111);
            !this;
FuzzerInjectionPoint(112);
            Math.sqrt(f66);
FuzzerInjectionPoint(113);
            6 >>> 3;
FuzzerInjectionPoint(114);
            Math.log(6);
FuzzerInjectionPoint(115);
            return v88 || v88;
FuzzerInjectionPoint(116);
        },

        get g() {
FuzzerInjectionPoint(118);
            const v98 = 3 || 3;
FuzzerInjectionPoint(119);
            !this;
FuzzerInjectionPoint(120);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(121);
            6 >>> 3;
FuzzerInjectionPoint(122);
            Math.log(6);
FuzzerInjectionPoint(123);
            return v98 || v98;
FuzzerInjectionPoint(124);
        },

    };
FuzzerInjectionPoint(126);
    v104.g = v104;
FuzzerInjectionPoint(127);
    class C106 {

        static [42222];

    }
FuzzerInjectionPoint(130);
    Date();
FuzzerInjectionPoint(131);
    const v113 = new SharedArrayBuffer(6, { maxByteLength: 233 });
FuzzerInjectionPoint(132);
    new Uint16Array(v113);
FuzzerInjectionPoint(133);
    v104.c = v104;
FuzzerInjectionPoint(134);
    return v104;
FuzzerInjectionPoint(135);
}
FuzzerInjectionPoint(136);
class C116 extends f1 {

    static #c = v18;

    3149 = 256;

    static #d = v47;

}
FuzzerInjectionPoint(141);
new C116();
FuzzerInjectionPoint(142);
let v118 = f67(256, 256, v65, v60);
FuzzerInjectionPoint(143);
f67(2455, 3127, BigInt64Array, v118);
FuzzerInjectionPoint(144);
const v120 = f67(3127, 256, f67, 2455);
FuzzerInjectionPoint(145);
v120.g = v120;
FuzzerInjectionPoint(146);
const v121 = f66();
FuzzerInjectionPoint(147);
let v122;
FuzzerInjectionPoint(148);
try { v122 = v121.reverse(); } catch (e) {}
FuzzerInjectionPoint(149);
const v123 = v122?.findLastIndex;
FuzzerInjectionPoint(150);
try { new v123(v43); } catch (e) {}
FuzzerInjectionPoint(151);
%PrepareFunctionForOptimization(f66);
FuzzerInjectionPoint(152);
const v125 = f66();
FuzzerInjectionPoint(153);
try { v125.reverse(); } catch (e) {}
FuzzerInjectionPoint(154);
const v127 = f66();
FuzzerInjectionPoint(155);
%OptimizeMaglevOnNextCall(f66);
FuzzerInjectionPoint(156);
let v128 = f66();
FuzzerInjectionPoint(157);
[v118,v128,...BigInt64Array] = v121;
FuzzerInjectionPoint(158);
new Uint32Array(v127, 2455, v128);
FuzzerInjectionPoint(159);
new Date();