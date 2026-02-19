
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -53067;
FuzzerInjectionPoint(4);
    this.e = -53067;
FuzzerInjectionPoint(5);
    this.b = -53067;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F0();
FuzzerInjectionPoint(8);
const v4 = new F0(v3, v3);
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);
const v9 = [887383477,-1165703094,-8468];
FuzzerInjectionPoint(11);
[0,-65536,5,3,1073741823,-2147483648,14];
FuzzerInjectionPoint(12);
const v11 = [44111,11091,8,-63957,7];
FuzzerInjectionPoint(13);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(14);
    const v23 = {

        h: a14,

        set a(a18) {
FuzzerInjectionPoint(17);
            Reflect.construct(a18, [a14], F0);
FuzzerInjectionPoint(18);
            try { a15(v11, a16, a18); } catch (e) {}
FuzzerInjectionPoint(19);
            super.h = Reflect;
FuzzerInjectionPoint(20);
        },

        f: a14,

        g: "asyncDispose",

        c: "asyncDispose",

        b: "asyncDispose",

        d: "-21081594",

        7: v4,

        __proto__: a15,

    };
FuzzerInjectionPoint(29);
    return v23;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f12(v4, v4, v9, v3);
FuzzerInjectionPoint(32);
const v25 = f12(v3, v11, F0, v4);
FuzzerInjectionPoint(33);
const v26 = f12(v3, f12, v11, v3);
FuzzerInjectionPoint(34);
function F27(a29, a30) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    this.h = "asyncDispose";
FuzzerInjectionPoint(37);
    this.replace = v26;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
new F27("bigint", v25);
FuzzerInjectionPoint(40);
new F27("-21081594", v26);
FuzzerInjectionPoint(41);
new F27("asyncDispose", v26);
FuzzerInjectionPoint(42);
function f34() {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v36 = new Map();
FuzzerInjectionPoint(45);
const v37 = [v36,Map,v36];
FuzzerInjectionPoint(46);
const v38 = [v37,v37,Map,v37,v37];
FuzzerInjectionPoint(47);
const v39 = [v38,v38];
FuzzerInjectionPoint(48);
function f40(a41, a42, a43, a44) {
FuzzerInjectionPoint(49);
    return { [a41]: a43, ...v36, c: a41 };
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f40(v37, f34, v38, v39, v38);
FuzzerInjectionPoint(52);
const v47 = f40(v37, f34, v37, v39);
FuzzerInjectionPoint(53);
const v48 = f40(v39, f40, v39, v37);
FuzzerInjectionPoint(54);
const v49 = /0s4L/usy;
FuzzerInjectionPoint(55);
/\P{Decimal_Number}/mudsiy;
FuzzerInjectionPoint(56);
const v51 = /a\nb\bc/my;
FuzzerInjectionPoint(57);
let v52 = [f34,v51,v37,v51,v51];
FuzzerInjectionPoint(58);
v52 = v38;
FuzzerInjectionPoint(59);
v51[v36] |= v49;
FuzzerInjectionPoint(60);
const v53 = v37 && v49;
FuzzerInjectionPoint(61);
const v56 = 2 || v38;
FuzzerInjectionPoint(62);
Math.log2(v53);
FuzzerInjectionPoint(63);
Math.atanh(v38);
FuzzerInjectionPoint(64);
let v59 = v56 ** v53;
FuzzerInjectionPoint(65);
const v60 = ~v53;
FuzzerInjectionPoint(66);
++v59 >> v38;
FuzzerInjectionPoint(67);
for (const v63 in v48) {
FuzzerInjectionPoint(68);
    const v64 = f40(v38, v60, v39, v38);
FuzzerInjectionPoint(69);
    try { v64.test(); } catch (e) {}
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v70 = [Map,v36,v47,f34,[f34,Map,v39,v38,v37]];
FuzzerInjectionPoint(72);
new WeakMap();
FuzzerInjectionPoint(73);
const v75 = new Float64Array([-16148.591202416457,-51.9214568897313,960446.5914759454,-1000.0]);
FuzzerInjectionPoint(74);
v70.__proto__ = v75;
FuzzerInjectionPoint(75);
gc({ execution: "async", type: "major" });