
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(6);
FuzzerInjectionPoint(2);
new Int32Array(127);
FuzzerInjectionPoint(3);
const v7 = { d: -39898 };
FuzzerInjectionPoint(4);
const v8 = { ...v7 };
FuzzerInjectionPoint(5);
v8.d = v8;
FuzzerInjectionPoint(6);
function f10(a11) {
FuzzerInjectionPoint(7);
    return a11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f12() {
FuzzerInjectionPoint(10);
    Int32Array.d = Int32Array;
FuzzerInjectionPoint(11);
    return f12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(14);
function F15() {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    function f17(a18) {
FuzzerInjectionPoint(17);
        return f17;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f17 });
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new Float32Array(191);
FuzzerInjectionPoint(22);
class C26 {

    static [1000.0];

    #valueOf(a28) {
FuzzerInjectionPoint(25);
        return 9007199254740992;
FuzzerInjectionPoint(26);
    }

    constructor(a33, a34) {
FuzzerInjectionPoint(28);
        a33 & a33;
FuzzerInjectionPoint(29);
        this.f = a34;
FuzzerInjectionPoint(30);
        try { new a33(a33, -388987.5478325635, this, a34); } catch (e) {}
FuzzerInjectionPoint(31);
        let v37;
FuzzerInjectionPoint(32);
        try { v37 = new a34(); } catch (e) {}
FuzzerInjectionPoint(33);
        let v38;
FuzzerInjectionPoint(34);
        try { v38 = v37.find(a34, a33, v37, this); } catch (e) {}
FuzzerInjectionPoint(35);
        v38 ?? v38;
FuzzerInjectionPoint(36);
        let v40 = v38 && -388987.5478325635;
FuzzerInjectionPoint(37);
        ({"f":v40,} = a33);
FuzzerInjectionPoint(38);
        super[v37] = a33;
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
C26[1000] = C26;
FuzzerInjectionPoint(42);
const v41 = new C26(-388987.5478325635, -9007199254740990);
FuzzerInjectionPoint(43);
const v42 = new C26(v41, 1000.0);
FuzzerInjectionPoint(44);
const v43 = new C26(v42, 1000.0);
FuzzerInjectionPoint(45);
v43.h = v43;
FuzzerInjectionPoint(46);
const v46 = new Uint16Array(3);
FuzzerInjectionPoint(47);
new Uint32Array(v46);
FuzzerInjectionPoint(48);
const v49 = /(?=)/mvy;
FuzzerInjectionPoint(49);
/oWa\D(\c~)/dsgi;
FuzzerInjectionPoint(50);
/La{0,1}?/dvs;
FuzzerInjectionPoint(51);
function f53() {
FuzzerInjectionPoint(52);
    return f53;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v56 = new Set([f53]);
FuzzerInjectionPoint(55);
13n ^ 13n;
FuzzerInjectionPoint(56);
~-1464590951n;
FuzzerInjectionPoint(57);
try { new BigInt64Array(BigInt64Array, BigInt64Array, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(58);
new BigInt64Array(0);
FuzzerInjectionPoint(59);
try { new BigInt64Array(-9007199254740990, v41, C26); } catch (e) {}
FuzzerInjectionPoint(60);
const v68 = new BigInt64Array(255);
FuzzerInjectionPoint(61);
try { v68.join(v42); } catch (e) {}
FuzzerInjectionPoint(62);
class C72 {

}
FuzzerInjectionPoint(64);
const v75 = new Date();
FuzzerInjectionPoint(65);
v75.setFullYear("IQpF4", C72, C72);
FuzzerInjectionPoint(66);
new BigInt64Array(3294);
FuzzerInjectionPoint(67);
const v78 = [-Infinity,-107.39089435523158,-3.0];
FuzzerInjectionPoint(68);
class C80 extends WeakSet {

}
FuzzerInjectionPoint(70);
const v82 = new Float64Array();
FuzzerInjectionPoint(71);
const v86 = 536870889n + 536870889n;
FuzzerInjectionPoint(72);
const v87 = v7?.entries;
FuzzerInjectionPoint(73);
try { new v87(Uint32Array, v86, 257, v87, v82); } catch (e) {}
FuzzerInjectionPoint(74);
const v89 = [52039,554392456];
FuzzerInjectionPoint(75);
function F90(a92, a93) {
FuzzerInjectionPoint(76);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(77);
    const v94 = this?.__lookupSetter__;
FuzzerInjectionPoint(78);
    return {};
FuzzerInjectionPoint(79);
    new Uint32Array(Uint32Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(80);
    try { new v94(this); } catch (e) {}
FuzzerInjectionPoint(81);
    a92[1];
FuzzerInjectionPoint(82);
    a93.arguments[1];
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
const v102 = new F90(v78, F90);
FuzzerInjectionPoint(85);
v102.length;
FuzzerInjectionPoint(86);
const v105 = new Int8Array(v89);
FuzzerInjectionPoint(87);
0 - 0;
FuzzerInjectionPoint(88);
class C113 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(92);
        this != this;
FuzzerInjectionPoint(93);
        new Uint16Array(10);
FuzzerInjectionPoint(94);
        new Uint32Array(128);
FuzzerInjectionPoint(95);
        new BigUint64Array(16);
FuzzerInjectionPoint(96);
        return "d";
FuzzerInjectionPoint(97);
    }

}
FuzzerInjectionPoint(99);
const v124 = new C113();
FuzzerInjectionPoint(100);
let v125 = new C113();
FuzzerInjectionPoint(101);
const v126 = new C113();
FuzzerInjectionPoint(102);
class C127 extends C113 {

    static #valueOf(a129, a130) {
FuzzerInjectionPoint(104);
        super[v125 = C113] = v126;
FuzzerInjectionPoint(105);
        ("b")[a130];
FuzzerInjectionPoint(106);
        typeof this === "undefined";
FuzzerInjectionPoint(107);
        return "b";
FuzzerInjectionPoint(108);
    }

    [v124] = v124;

    static ["d"];

    ["a"] = "a";

    static 16;

    static #d;

    [v125];

}
FuzzerInjectionPoint(116);
const v135 = new C127();
FuzzerInjectionPoint(117);
const v136 = new C127();
FuzzerInjectionPoint(118);
const v165 = {

    ...v56,

    c: v136,

    e: v136,

    __proto__: C113,

    [v56]: C113,

    ...BigInt64Array,

    type: "b",

    m(a138, a139, a140, a141) {
FuzzerInjectionPoint(127);
        v49 ^ a138;
FuzzerInjectionPoint(128);
        F15(BigInt64Array, C80);
FuzzerInjectionPoint(129);
        let v144 = 0;
FuzzerInjectionPoint(130);
        v144 < 10;
FuzzerInjectionPoint(131);
        -9007199254740990 * -9007199254740990;
FuzzerInjectionPoint(132);
        -(-8);
FuzzerInjectionPoint(133);
        Math.fround();
FuzzerInjectionPoint(134);
        v144++;
FuzzerInjectionPoint(135);
        return v49;
FuzzerInjectionPoint(136);
    },

    ["a"](a154, a155, a156, a157) {
FuzzerInjectionPoint(138);
        const v158 = (a159, a160, a161) => {
FuzzerInjectionPoint(139);
            return a154;
FuzzerInjectionPoint(140);
        };
FuzzerInjectionPoint(141);
        try { a154(); } catch (e) {}
FuzzerInjectionPoint(142);
        a157 = this;
FuzzerInjectionPoint(143);
        super[v135];
FuzzerInjectionPoint(144);
        /A(?:ab)|cde(ab|cde)(?=)/musi;
FuzzerInjectionPoint(145);
    },

};
FuzzerInjectionPoint(147);
const v166 = new BigInt64Array();
FuzzerInjectionPoint(148);
try { v166.toString(); } catch (e) {}
FuzzerInjectionPoint(149);
let v168;
FuzzerInjectionPoint(150);
try { v168 = v166.fill(v102); } catch (e) {}
FuzzerInjectionPoint(151);
v168 ?? v168;
FuzzerInjectionPoint(152);
function f171() {
FuzzerInjectionPoint(153);
    return v105;
FuzzerInjectionPoint(154);
}
FuzzerInjectionPoint(155);
function f172(a173, a174, a175) {
FuzzerInjectionPoint(156);
    return a173;
FuzzerInjectionPoint(157);
}
FuzzerInjectionPoint(158);
const v177 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x31, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x31, 0x37, 0x32, 0x00, 0x00, 0x07,

    0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D,

    0x70, 0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x37,

    0x31, 0x00, 0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

    0x00, 0x0A, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07,

    0x01, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01,

    0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01,

    0x01, 0x00, 0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v172: f172,

    import_1_v171: f171,

} });