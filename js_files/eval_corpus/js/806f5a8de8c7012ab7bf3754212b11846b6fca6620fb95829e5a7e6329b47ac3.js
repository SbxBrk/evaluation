
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v11 = {

        __proto__: 268435440,

        9: 2147483648,

        get c() {
FuzzerInjectionPoint(6);
            this.valueOf = 2147483647;
FuzzerInjectionPoint(7);
            const v9 = [Reflect];
FuzzerInjectionPoint(8);
            Reflect.construct(9007199254740992, v9, 2147483647);
FuzzerInjectionPoint(9);
            return v9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
const v13 = f0();
FuzzerInjectionPoint(16);
const v14 = f0();
FuzzerInjectionPoint(17);
const v15 = [v12,v13];
FuzzerInjectionPoint(18);
[v12,v14,v14,v14,v12];
FuzzerInjectionPoint(19);
[v14,v12,v13,v13];
FuzzerInjectionPoint(20);
const v18 = /(?:foo)/dvgiy;
FuzzerInjectionPoint(21);
/Bnt/msi;
FuzzerInjectionPoint(22);
/(?:ab|cde)/dv;
FuzzerInjectionPoint(23);
[f0,v18,v18,v12,v15];
FuzzerInjectionPoint(24);
[[v18]];
FuzzerInjectionPoint(25);
const v26 = new Uint16Array(4);
FuzzerInjectionPoint(26);
new Int16Array(257);
FuzzerInjectionPoint(27);
function F32(a34, a35) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    this.f = a34;
FuzzerInjectionPoint(30);
    this.g = a34;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new Int16Array(435);
FuzzerInjectionPoint(33);
function F39(a41, a42, a43, a44) {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    a42.concat();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
for (const v47 in []) {
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
new Uint16Array(660);
FuzzerInjectionPoint(40);
new BigInt64Array(129);
FuzzerInjectionPoint(41);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(42);
new Int16Array(9);
FuzzerInjectionPoint(43);
function F58() {
FuzzerInjectionPoint(44);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    this.e = this;
FuzzerInjectionPoint(46);
    this.h = 8;
FuzzerInjectionPoint(47);
    this.e = 8;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
function f61() {
FuzzerInjectionPoint(50);
    const v62 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(51);
    for (let v63 = 0; v63 < 5; v63++) {
FuzzerInjectionPoint(52);
        const v64 = v62[v63];
FuzzerInjectionPoint(53);
        const v65 = v64 >>> v64;
FuzzerInjectionPoint(54);
        v65 == v65;
FuzzerInjectionPoint(55);
        v64 || v64;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    return v62;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f61();
FuzzerInjectionPoint(60);
const v69 = new F58();
FuzzerInjectionPoint(61);
v69[65536] = v26;
FuzzerInjectionPoint(62);
const v70 = new F58();
FuzzerInjectionPoint(63);
Object.defineProperty(v70, 65536, { value: 9 });
FuzzerInjectionPoint(64);
new F58();
FuzzerInjectionPoint(65);
function F72(a74) {
FuzzerInjectionPoint(66);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(67);
    this.g = a74;
FuzzerInjectionPoint(68);
    this.g = this;
FuzzerInjectionPoint(69);
    a74[65536] = Uint16Array;
FuzzerInjectionPoint(70);
    this.g = a74;
FuzzerInjectionPoint(71);
    a74.b = v69;
FuzzerInjectionPoint(72);
    this.f = a74;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
class C76 {

    constructor(a78, a79) {
FuzzerInjectionPoint(76);
        try {
FuzzerInjectionPoint(77);
            super.p();
FuzzerInjectionPoint(78);
        } catch(e81) {
FuzzerInjectionPoint(79);
            const v83 = e81.constructor.constructor;
FuzzerInjectionPoint(80);
            try { v83(e81); } catch (e) {}
FuzzerInjectionPoint(81);
        }
FuzzerInjectionPoint(82);
    }

}
FuzzerInjectionPoint(84);
new C76();
FuzzerInjectionPoint(85);
function F86(a88) {
FuzzerInjectionPoint(86);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(87);
    this.h = a88;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v91 = new Uint16Array(549);
FuzzerInjectionPoint(90);
v91[248] = v91;
FuzzerInjectionPoint(91);
new BigInt64Array(660);
FuzzerInjectionPoint(92);
new F86(-1000000000.0);
FuzzerInjectionPoint(93);
const v94 = new F72(v70);
FuzzerInjectionPoint(94);
const v95 = new F72(F72);
FuzzerInjectionPoint(95);
new F72(v69);
FuzzerInjectionPoint(96);
class C101 {

    static get f() {
FuzzerInjectionPoint(98);
    }

    [3567];

}
FuzzerInjectionPoint(101);
const v103 = new C101();
FuzzerInjectionPoint(102);
v103[9223372036854775807n] = Set;
FuzzerInjectionPoint(103);
new Int32Array(573);
FuzzerInjectionPoint(104);
try { v94(Int32Array, 573, Int32Array); } catch (e) {}
FuzzerInjectionPoint(105);
let v107 = 10;
FuzzerInjectionPoint(106);
new Float64Array(v107);
FuzzerInjectionPoint(107);
new BigUint64Array(64);
FuzzerInjectionPoint(108);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(109);
function f117() {
FuzzerInjectionPoint(110);
    return f0;
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
class C120 {

    static [Float32Array] = f117;

}
FuzzerInjectionPoint(115);
const v122 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(116);
class C123 extends Set {

    [v122] = v122;

}
FuzzerInjectionPoint(119);
function F126(a128, a129, a130) {
FuzzerInjectionPoint(120);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(121);
    ([Float32Array,Float32Array]).flat(3732).fill(a130);
FuzzerInjectionPoint(122);
}
FuzzerInjectionPoint(123);
gc();
FuzzerInjectionPoint(124);
new Float64Array(3904);
FuzzerInjectionPoint(125);
new Uint32Array(1858);
FuzzerInjectionPoint(126);
const v141 = new BigUint64Array();
FuzzerInjectionPoint(127);
class C143 {

    constructor(a145, a146) {
FuzzerInjectionPoint(129);
    }

}
FuzzerInjectionPoint(131);
v141.__proto__ = C143;
FuzzerInjectionPoint(132);
try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(133);
const v154 = new Uint8Array(660);
FuzzerInjectionPoint(134);
var b = 160;
FuzzerInjectionPoint(135);
try {
FuzzerInjectionPoint(136);
    --v107;
FuzzerInjectionPoint(137);
    v154[9] = -1900691789;
FuzzerInjectionPoint(138);
    Date.prototype &= 14;
FuzzerInjectionPoint(139);
} catch(e157) {
FuzzerInjectionPoint(140);
}
FuzzerInjectionPoint(141);
const v158 = new C143(C143, C143);
FuzzerInjectionPoint(142);
v158.n = gc;
FuzzerInjectionPoint(143);
v95.f;
FuzzerInjectionPoint(144);
[127,4096,8,268435456,952105999,-54257,-7,-128,-2];
FuzzerInjectionPoint(145);
const v162 = [-891396520];
FuzzerInjectionPoint(146);
const v163 = [60194,2147483647,1073741824];
FuzzerInjectionPoint(147);
try { v158.n(Float64Array); } catch (e) {}
FuzzerInjectionPoint(148);
function f165(a166) {
FuzzerInjectionPoint(149);
    const v169 = {

        f: a166,

        4: a166,

        __proto__: v70,

        ...v162,

        h: 573,

        a: BigUint64Array,

        [-4294967295](a168) {
FuzzerInjectionPoint(157);
        },

    };
FuzzerInjectionPoint(159);
    v169[65536] = v163;
FuzzerInjectionPoint(160);
    v169[65536] = v169;
FuzzerInjectionPoint(161);
    return v169;
FuzzerInjectionPoint(162);
}
FuzzerInjectionPoint(163);
f165(C143);
FuzzerInjectionPoint(164);
f165();
FuzzerInjectionPoint(165);
%OptimizeFunctionOnNextCall(f165);
FuzzerInjectionPoint(166);
f165();
FuzzerInjectionPoint(167);
[2.2382557858024164e+307,-3.1486796532599345e+307,1000000.0,-305.3430429173918,1000000000000.0,-441121.9968713613,-8.800639632516411,-2.220446049250313e-16];
FuzzerInjectionPoint(168);
[4294967296,64,-268435456,129,512,2083638636,9007199254740992,4,1034550994,0];