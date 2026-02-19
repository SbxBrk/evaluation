
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [2147483647,268435441,-1,10,-33897,-9223372036854775808,1698009866,-536870912];
FuzzerInjectionPoint(2);
const v4 = v3?.fill;
FuzzerInjectionPoint(3);
try { new v4(467749816); } catch (e) {}
FuzzerInjectionPoint(4);
let v6 = [4294967296,-65537,-1798252599,56094,29769,-2147483648,-2147483647,-1,6,42792];
FuzzerInjectionPoint(5);
const v7 = [43965,-4294967297,2147483649,548730448];
FuzzerInjectionPoint(6);
try { v7.concat(v7); } catch (e) {}
FuzzerInjectionPoint(7);
class C9 {

    n(a11, a12, a13) {
FuzzerInjectionPoint(9);
        super.a;
FuzzerInjectionPoint(10);
        v6 = this;
FuzzerInjectionPoint(11);
        16 <= this ? 16 : this;
FuzzerInjectionPoint(12);
        return v3;
FuzzerInjectionPoint(13);
    }

    static b;

    static [v3];

    #d;

}
FuzzerInjectionPoint(18);
C9.b = C9;
FuzzerInjectionPoint(19);
new C9();
FuzzerInjectionPoint(20);
new C9();
FuzzerInjectionPoint(21);
new C9();
FuzzerInjectionPoint(22);
4096 >>> 4096;
FuzzerInjectionPoint(23);
-15 > -15;
FuzzerInjectionPoint(24);
function f25() {
FuzzerInjectionPoint(25);
    return -15;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
let v26;
FuzzerInjectionPoint(28);
try { v26 = f25(); } catch (e) {}
FuzzerInjectionPoint(29);
-(-1659294959);
FuzzerInjectionPoint(30);
function F31(a33, a34, a35) {
FuzzerInjectionPoint(31);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
    try { this.propertyIsEnumerable(a33); } catch (e) {}
FuzzerInjectionPoint(33);
    ~a33;
FuzzerInjectionPoint(34);
    a34 >>> a34;
FuzzerInjectionPoint(35);
    a35 - a35;
FuzzerInjectionPoint(36);
    this.g = -1659294959;
FuzzerInjectionPoint(37);
    this.f = -1659294959;
FuzzerInjectionPoint(38);
    this.b = f25;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
F31.length;
FuzzerInjectionPoint(41);
const v41 = new F31(-1659294959, -2147483649, -1659294959);
FuzzerInjectionPoint(42);
const v42 = new F31(-1659294959, 4096, 4096);
FuzzerInjectionPoint(43);
new Float32Array();
FuzzerInjectionPoint(44);
function F45() {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v47 = F45?.constructor;
FuzzerInjectionPoint(48);
try { v47.call(v3); } catch (e) {}
FuzzerInjectionPoint(49);
let v49;
FuzzerInjectionPoint(50);
try { v49 = new v47(v41); } catch (e) {}
FuzzerInjectionPoint(51);
v49 ?? v49;
FuzzerInjectionPoint(52);
const v51 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(53);
try { v51.with(f25, v51); } catch (e) {}
FuzzerInjectionPoint(54);
const v53 = [0,-1700179042,7,-14,-65537];
FuzzerInjectionPoint(55);
v53[0] = v53;
FuzzerInjectionPoint(56);
~-999583.6677010162;
FuzzerInjectionPoint(57);
function F56(a58, a59) {
FuzzerInjectionPoint(58);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
try { F56.bind(v26); } catch (e) {}
FuzzerInjectionPoint(61);
const v61 = F56.name;
FuzzerInjectionPoint(62);
v61[2] = v61;
FuzzerInjectionPoint(63);
let v62 = 4.0;
FuzzerInjectionPoint(64);
v62--;
FuzzerInjectionPoint(65);
class C64 {

}
FuzzerInjectionPoint(67);
try { new C64(); } catch (e) {}
FuzzerInjectionPoint(68);
const v66 = new C64();
FuzzerInjectionPoint(69);
const v67 = v66?.constructor;
FuzzerInjectionPoint(70);
try { new v67(); } catch (e) {}
FuzzerInjectionPoint(71);
try { v66.toString(); } catch (e) {}
FuzzerInjectionPoint(72);
function f70(a71, a72) {
FuzzerInjectionPoint(73);
    a71.name;
FuzzerInjectionPoint(74);
    a71.prototype = a71;
FuzzerInjectionPoint(75);
    a71[16] = a71;
FuzzerInjectionPoint(76);
    F56 ?? F56;
FuzzerInjectionPoint(77);
    2 === 2;
FuzzerInjectionPoint(78);
    new Uint8ClampedArray(2);
FuzzerInjectionPoint(79);
    const v80 = new Float32Array();
FuzzerInjectionPoint(80);
    try { v80.values(); } catch (e) {}
FuzzerInjectionPoint(81);
    a71[16] = a71;
FuzzerInjectionPoint(82);
    const v102 = {

        a: a72,

        c: v80,

        h: v53,

        set h(a83) {
FuzzerInjectionPoint(87);
        },

        ...v80,

        f: a71,

        [2](a85) {
FuzzerInjectionPoint(91);
        },

        set d(a87) {
FuzzerInjectionPoint(93);
        },

        set e(a89) {
FuzzerInjectionPoint(95);
            super[F56] = a71;
FuzzerInjectionPoint(96);
        },

        h: -999583.6677010162,

        [2](a91, a92, a93) {
FuzzerInjectionPoint(99);
        },

        arguments: v51,

        d: v47,

        h: v62,

        [a71]: v66,

        [Float32Array](a95, a96, a97) {
FuzzerInjectionPoint(105);
        },

        m(a99, a100) {
FuzzerInjectionPoint(107);
        },

    };
FuzzerInjectionPoint(109);
    return v102;
FuzzerInjectionPoint(110);
}
FuzzerInjectionPoint(111);
f70.prototype;
FuzzerInjectionPoint(112);
f70(F45, F45);
FuzzerInjectionPoint(113);
f70[1] = f70;
FuzzerInjectionPoint(114);
const v105 = f70(v66);
FuzzerInjectionPoint(115);
class C106 {

    constructor(a108, a109) {
FuzzerInjectionPoint(117);
        a108 ?? a108;
FuzzerInjectionPoint(118);
        a109 ?? a109;
FuzzerInjectionPoint(119);
        -999583.6677010162 ?? a109;
FuzzerInjectionPoint(120);
        const v113 = this.__defineSetter__;
FuzzerInjectionPoint(121);
        try { v113.bind(v42); } catch (e) {}
FuzzerInjectionPoint(122);
        const v115 = f70(this, f70);
FuzzerInjectionPoint(123);
        v115[2] = v115;
FuzzerInjectionPoint(124);
        const v116 = (-2147483649).f;
FuzzerInjectionPoint(125);
        v116 ?? v116;
FuzzerInjectionPoint(126);
        const v118 = v116 ?? v116;
FuzzerInjectionPoint(127);
        v118 ?? v118;
FuzzerInjectionPoint(128);
        %OptimizeFunctionOnNextCall(f70);
FuzzerInjectionPoint(129);
        f70(this);
FuzzerInjectionPoint(130);
    }

    e = f70;

}
FuzzerInjectionPoint(133);
C106.e = C106;
FuzzerInjectionPoint(134);
C106.name;
FuzzerInjectionPoint(135);
try { (467749816).propertyIsEnumerable(v105); } catch (e) {}
FuzzerInjectionPoint(136);
const v123 = new C106();
FuzzerInjectionPoint(137);
v123[16] = v123;
FuzzerInjectionPoint(138);
const v124 = new F31(-1659294959, -1659294959, -1659294959);
FuzzerInjectionPoint(139);
function f125(a126, a127, a128, a129) {
FuzzerInjectionPoint(140);
    a126.d = a126;
FuzzerInjectionPoint(141);
    try { a129.b(); } catch (e) {}
FuzzerInjectionPoint(142);
    -a127;
FuzzerInjectionPoint(143);
    const v140 = {

        o(a133, a134) {
FuzzerInjectionPoint(145);
            const v135 = `
FuzzerInjectionPoint(146);
                try {
FuzzerInjectionPoint(147);
                    v124.p(a129, a128);
FuzzerInjectionPoint(148);
                } catch(e137) {
FuzzerInjectionPoint(149);
                }
FuzzerInjectionPoint(150);
            `;
FuzzerInjectionPoint(151);
            eval(v135);
FuzzerInjectionPoint(152);
            return a129;
FuzzerInjectionPoint(153);
        },

        a: F31,

        b: a128,

        __proto__: a126,

    };
FuzzerInjectionPoint(158);
    try { v140.apply(v42, v42); } catch (e) {}
FuzzerInjectionPoint(159);
    return v140;
FuzzerInjectionPoint(160);
}
FuzzerInjectionPoint(161);
f125.prototype = f125;
FuzzerInjectionPoint(162);
f125(f125(f125(F31, -15, v42, v41), -15, v41, v41), 13, v42, v124);
FuzzerInjectionPoint(163);
Date.prototype;
FuzzerInjectionPoint(164);
Symbol.e = Symbol;
FuzzerInjectionPoint(165);
Date[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(166);
const v149 = new Date();
FuzzerInjectionPoint(167);
try { v149.toString(); } catch (e) {}
FuzzerInjectionPoint(168);
new Uint16Array();
FuzzerInjectionPoint(169);
const v154 = new Date();
FuzzerInjectionPoint(170);
let v155;
FuzzerInjectionPoint(171);
try { v155 = v154.toLocaleTimeString(); } catch (e) {}
FuzzerInjectionPoint(172);
try { v155.valueOf(); } catch (e) {}
FuzzerInjectionPoint(173);
class C157 {

    static {
FuzzerInjectionPoint(175);
    }

    [v149] = Date;

}
FuzzerInjectionPoint(178);
function f159() {
FuzzerInjectionPoint(179);
}
FuzzerInjectionPoint(180);
const v160 = [f159,f159,f159];
FuzzerInjectionPoint(181);
try { v160.keys(); } catch (e) {}
FuzzerInjectionPoint(182);
v160?.concat.name;
FuzzerInjectionPoint(183);
function f164() {
FuzzerInjectionPoint(184);
}
FuzzerInjectionPoint(185);
new BigUint64Array(128);
FuzzerInjectionPoint(186);
let v169;
FuzzerInjectionPoint(187);
try { v169 = F31.join(v62); } catch (e) {}
FuzzerInjectionPoint(188);
v169 ?? v169;
FuzzerInjectionPoint(189);
try { Date.now(); } catch (e) {}
FuzzerInjectionPoint(190);
class C174 extends Date {

}
FuzzerInjectionPoint(192);
try { new C174(); } catch (e) {}
FuzzerInjectionPoint(193);
function f176() {
FuzzerInjectionPoint(194);
}
FuzzerInjectionPoint(195);
BigUint64Array.length;
FuzzerInjectionPoint(196);
BigUint64Array.e = 467749816;
FuzzerInjectionPoint(197);
const v181 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(203);
class C182 {

}
FuzzerInjectionPoint(205);
const v183 = C182.__proto__;
FuzzerInjectionPoint(206);
Object.defineProperty(v183, "d", { value: Array });
FuzzerInjectionPoint(207);
v183();
FuzzerInjectionPoint(208);
try { ("async").link(-2147483649); } catch (e) {}
FuzzerInjectionPoint(209);
const v189 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(210);
v189.flavor = Array;
FuzzerInjectionPoint(211);
const v190 = gc(v189);
FuzzerInjectionPoint(212);
try { v190.then(459, v26); } catch (e) {}