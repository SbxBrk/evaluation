
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v16 = {

        __proto__: 268435440,

        9: 2147483648,

        get c() {
FuzzerInjectionPoint(7);
            this.valueOf = 2147483647;
FuzzerInjectionPoint(8);
            const v14 = [Reflect];
FuzzerInjectionPoint(9);
            Reflect.construct(9007199254740992, v14, 2147483647);
FuzzerInjectionPoint(10);
            return v14;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v16;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f5();
FuzzerInjectionPoint(16);
const v18 = f5();
FuzzerInjectionPoint(17);
const v19 = f5();
FuzzerInjectionPoint(18);
const v20 = [v17,v18];
FuzzerInjectionPoint(19);
[v17,v19,v19,v19,v17];
FuzzerInjectionPoint(20);
[v19,v17,v18,v18];
FuzzerInjectionPoint(21);
const v23 = /(?:foo)/dvgiy;
FuzzerInjectionPoint(22);
/Bnt/msi;
FuzzerInjectionPoint(23);
/(?:ab|cde)/dv;
FuzzerInjectionPoint(24);
[f5,v23,v23,v17,v20];
FuzzerInjectionPoint(25);
[v23];
FuzzerInjectionPoint(26);
[];
FuzzerInjectionPoint(27);
const v31 = new Uint16Array(4);
FuzzerInjectionPoint(28);
new Int16Array(257);
FuzzerInjectionPoint(29);
function F37(a39, a40) {
FuzzerInjectionPoint(30);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
    this.f = a39;
FuzzerInjectionPoint(32);
    this.g = a39;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
new Int16Array(435);
FuzzerInjectionPoint(35);
function F44(a46, a47, a48, a49) {
FuzzerInjectionPoint(36);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
    a47.concat();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
for (const v52 in []) {
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
new Uint16Array(660);
FuzzerInjectionPoint(42);
new BigInt64Array(129);
FuzzerInjectionPoint(43);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(44);
new Int16Array(9);
FuzzerInjectionPoint(45);
function F63() {
FuzzerInjectionPoint(46);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
    this.e = this;
FuzzerInjectionPoint(48);
    this.h = 8;
FuzzerInjectionPoint(49);
    this.e = 8;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
function f66() {
FuzzerInjectionPoint(52);
    const v67 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(53);
    for (let v68 = 0; v68 < 5; v68++) {
FuzzerInjectionPoint(54);
        const v69 = v67[v68];
FuzzerInjectionPoint(55);
        const v70 = v69 >>> v69;
FuzzerInjectionPoint(56);
        v70 == v70;
FuzzerInjectionPoint(57);
        v69 || v69;
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    return v67;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f66();
FuzzerInjectionPoint(62);
const v74 = new F63();
FuzzerInjectionPoint(63);
v74[65536] = v31;
FuzzerInjectionPoint(64);
const v75 = new F63();
FuzzerInjectionPoint(65);
Object.defineProperty(v75, 65536, { value: 9 });
FuzzerInjectionPoint(66);
new F63();
FuzzerInjectionPoint(67);
function F77(a79) {
FuzzerInjectionPoint(68);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(69);
    this.g = a79;
FuzzerInjectionPoint(70);
    this.g = this;
FuzzerInjectionPoint(71);
    a79[65536] = Uint16Array;
FuzzerInjectionPoint(72);
    this.g = a79;
FuzzerInjectionPoint(73);
    a79.b = v74;
FuzzerInjectionPoint(74);
    this.f = a79;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
class C81 {

    constructor(a83, a84) {
FuzzerInjectionPoint(78);
        try {
FuzzerInjectionPoint(79);
            super.p();
FuzzerInjectionPoint(80);
        } catch(e86) {
FuzzerInjectionPoint(81);
            const v88 = e86.constructor.constructor;
FuzzerInjectionPoint(82);
            try { v88(e86); } catch (e) {}
FuzzerInjectionPoint(83);
        }
FuzzerInjectionPoint(84);
    }

}
FuzzerInjectionPoint(86);
new C81();
FuzzerInjectionPoint(87);
function F91(a93) {
FuzzerInjectionPoint(88);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(89);
    this.h = a93;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
const v96 = new Uint16Array(549);
FuzzerInjectionPoint(92);
v96[248] = v96;
FuzzerInjectionPoint(93);
new BigInt64Array(660);
FuzzerInjectionPoint(94);
new F91(-1000000000.0);
FuzzerInjectionPoint(95);
const v99 = new F77(v75);
FuzzerInjectionPoint(96);
new F77(F77);
FuzzerInjectionPoint(97);
new F77(v74);
FuzzerInjectionPoint(98);
class C106 {

    static get f() {
FuzzerInjectionPoint(100);
    }

    [3567];

}
FuzzerInjectionPoint(103);
const v108 = new C106();
FuzzerInjectionPoint(104);
v108[9223372036854775807n] = Set;
FuzzerInjectionPoint(105);
new Int32Array(573);
FuzzerInjectionPoint(106);
try { v99(Int32Array, 573, Int32Array); } catch (e) {}
FuzzerInjectionPoint(107);
let v112 = 10;
FuzzerInjectionPoint(108);
new Float64Array(v112);
FuzzerInjectionPoint(109);
new BigUint64Array(64);
FuzzerInjectionPoint(110);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(111);
function f122() {
FuzzerInjectionPoint(112);
    return f5;
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
class C125 {

    static [Float32Array] = f122;

}
FuzzerInjectionPoint(117);
const v127 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(118);
class C128 extends Set {

    [v127] = v127;

}
FuzzerInjectionPoint(121);
function F131(a133, a134, a135) {
FuzzerInjectionPoint(122);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(123);
    ([Float32Array,Float32Array]).flat(3732).fill(a135);
FuzzerInjectionPoint(124);
}
FuzzerInjectionPoint(125);
new Uint32Array(1858);
FuzzerInjectionPoint(126);
class C144 {

    constructor(a146, a147) {
FuzzerInjectionPoint(128);
    }

}
FuzzerInjectionPoint(130);
new Uint8Array(660);
FuzzerInjectionPoint(131);
try {
FuzzerInjectionPoint(132);
    --v112;
FuzzerInjectionPoint(133);
} catch(e152) {
FuzzerInjectionPoint(134);
}
FuzzerInjectionPoint(135);
const v153 = new C144(C144, C144);
FuzzerInjectionPoint(136);
v153.n = gc;
FuzzerInjectionPoint(137);
const v155 = [-891396520];
FuzzerInjectionPoint(138);
[60194,2147483647,1073741824];
FuzzerInjectionPoint(139);
try { v153.n(Float64Array); } catch (e) {}
FuzzerInjectionPoint(140);
function f158(a159) {
FuzzerInjectionPoint(141);
    const v162 = {

        4: a159,

        __proto__: v75,

        ...v155,

        a: BigUint64Array,

        [-4294967295](a161) {
FuzzerInjectionPoint(147);
        },

    };
FuzzerInjectionPoint(149);
    return v162;
FuzzerInjectionPoint(150);
}
FuzzerInjectionPoint(151);
f158();
FuzzerInjectionPoint(152);
function F166() {
FuzzerInjectionPoint(153);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(154);
    with (/\11/msgiy) {
FuzzerInjectionPoint(155);
    }
FuzzerInjectionPoint(156);
}
FuzzerInjectionPoint(157);
function f169() {
FuzzerInjectionPoint(158);
    function f170(a171) {
FuzzerInjectionPoint(159);
        function f173() {
FuzzerInjectionPoint(160);
        }
FuzzerInjectionPoint(161);
    }
FuzzerInjectionPoint(162);
    function f174(a175, a176, a177) {
FuzzerInjectionPoint(163);
    }
FuzzerInjectionPoint(164);
    class C181 extends Date().constructor {

    }
FuzzerInjectionPoint(166);
}
FuzzerInjectionPoint(167);
function f182() {
FuzzerInjectionPoint(168);
    const v183 = {};
FuzzerInjectionPoint(169);
}
FuzzerInjectionPoint(170);
const v188 = new SharedArrayBuffer(1453, {});
FuzzerInjectionPoint(171);
new Uint8Array(v188);