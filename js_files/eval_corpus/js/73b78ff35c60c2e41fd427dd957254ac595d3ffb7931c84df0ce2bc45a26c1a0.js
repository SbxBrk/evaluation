
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
    }

    static e = "forEach";

    #a = "-65535";

    ["d"];

    #g;

    static 247;

}
FuzzerInjectionPoint(10);
const v10 = new C3("forEach", "-65535");
FuzzerInjectionPoint(11);
const v11 = new C3(C3, "-65535");
FuzzerInjectionPoint(12);
new C3(v10, v11);
FuzzerInjectionPoint(13);
-256n << -256n;
FuzzerInjectionPoint(14);
Uint8Array.length;
FuzzerInjectionPoint(15);
Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(16);
const v26 = new Uint8Array(9);
FuzzerInjectionPoint(17);
2135 < 2135;
FuzzerInjectionPoint(18);
new Uint8Array(2135);
FuzzerInjectionPoint(19);
-1;
FuzzerInjectionPoint(20);
const v34 = new Float64Array(1);
FuzzerInjectionPoint(21);
v34[0] = v34;
FuzzerInjectionPoint(22);
const v35 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(23);
try { v35.flatMap(9007199254740990n); } catch (e) {}
FuzzerInjectionPoint(24);
const v37 = v35.constructor;
FuzzerInjectionPoint(25);
try { new v37(v26); } catch (e) {}
FuzzerInjectionPoint(26);
new v37();
FuzzerInjectionPoint(27);
class C41 {

    2227607860 = -4294967297;

}
FuzzerInjectionPoint(30);
const t29 = C41?.constructor;
FuzzerInjectionPoint(31);
new t29(2n);
FuzzerInjectionPoint(32);
const v44 = /abc?/musg;
FuzzerInjectionPoint(33);
v44.dotAll = v44;
FuzzerInjectionPoint(34);
const v45 = /W/dsgi;
FuzzerInjectionPoint(35);
v45.b = v45;
FuzzerInjectionPoint(36);
const v46 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(37);
v46.b = v46;
FuzzerInjectionPoint(38);
v46.slice = v46;
FuzzerInjectionPoint(39);
function f47(a48, a49) {
FuzzerInjectionPoint(40);
    const v50 = a48.flags;
FuzzerInjectionPoint(41);
    a48.flags.length;
FuzzerInjectionPoint(42);
    a48.dotAll = a48;
FuzzerInjectionPoint(43);
    const v56 = {

        105: a48,

        ...v45,

        __proto__: a49,

        p(a54) {
FuzzerInjectionPoint(48);
            super.d ||= a54;
FuzzerInjectionPoint(49);
            return a48;
FuzzerInjectionPoint(50);
        },

    };
FuzzerInjectionPoint(52);
    v56[105] = v56;
FuzzerInjectionPoint(53);
    v56[105];
FuzzerInjectionPoint(54);
    v56[105] = v56;
FuzzerInjectionPoint(55);
    function F58(a60, a61, a62) {
FuzzerInjectionPoint(56);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(57);
        this.toString();
FuzzerInjectionPoint(58);
        a61.global = a61;
FuzzerInjectionPoint(59);
        const v64 = a62 ?? a62;
FuzzerInjectionPoint(60);
        v64 ?? v64;
FuzzerInjectionPoint(61);
        const v66 = a61.dotAll;
FuzzerInjectionPoint(62);
        v66 && v66;
FuzzerInjectionPoint(63);
        v66 && v66;
FuzzerInjectionPoint(64);
        this.f = a60;
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    const v69 = new F58(v45, v45);
FuzzerInjectionPoint(67);
    const v70 = new F58(v44, a49, v44);
FuzzerInjectionPoint(68);
    const v71 = v70?.constructor;
FuzzerInjectionPoint(69);
    try { new v71(v50, v70, v69); } catch (e) {}
FuzzerInjectionPoint(70);
    v70.c = v70;
FuzzerInjectionPoint(71);
    const v73 = v70.f;
FuzzerInjectionPoint(72);
    v73.dotAll;
FuzzerInjectionPoint(73);
    v73.b = v73;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
const v76 = new Uint16Array();
FuzzerInjectionPoint(76);
const v78 = v76.buffer.transfer();
FuzzerInjectionPoint(77);
class C79 {

}
FuzzerInjectionPoint(79);
const v80 = C79?.apply;
FuzzerInjectionPoint(80);
try { new v80("-65535", v78); } catch (e) {}
FuzzerInjectionPoint(81);
let v82;
FuzzerInjectionPoint(82);
try { v82 = f47.toString(); } catch (e) {}
FuzzerInjectionPoint(83);
v82[909] = v82;
FuzzerInjectionPoint(84);
Object.defineProperty(f47, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(85);
const v83 = f47(v45, v45);
FuzzerInjectionPoint(86);
v83 ?? v83;
FuzzerInjectionPoint(87);
const v85 = v44.__proto__;
FuzzerInjectionPoint(88);
try { v85.toString(); } catch (e) {}
FuzzerInjectionPoint(89);
v85.c = f47;
FuzzerInjectionPoint(90);
v85.c = v85;
FuzzerInjectionPoint(91);
const v87 = f47(v85, f47);
FuzzerInjectionPoint(92);
v87 ?? v87;
FuzzerInjectionPoint(93);
const v89 = f47(v85, f47);
FuzzerInjectionPoint(94);
let v90;
FuzzerInjectionPoint(95);
try { v90 = v89.p(); } catch (e) {}
FuzzerInjectionPoint(96);
v90 ?? v90;
FuzzerInjectionPoint(97);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(98);
const v92 = f47(v46, v44);
FuzzerInjectionPoint(99);
v92 ?? v92;
FuzzerInjectionPoint(100);
v92 ?? v92;
FuzzerInjectionPoint(101);
let v95 = "string";
FuzzerInjectionPoint(102);
v95[2];
FuzzerInjectionPoint(103);
const v97 = v95--;
FuzzerInjectionPoint(104);
let v98;
FuzzerInjectionPoint(105);
try { v98 = v97.slice(); } catch (e) {}
FuzzerInjectionPoint(106);
v98 ?? v98;
FuzzerInjectionPoint(107);
1 !== 1;
FuzzerInjectionPoint(108);
class C102 {

    constructor(a104, a105) {
FuzzerInjectionPoint(110);
        try {
FuzzerInjectionPoint(111);
            super.p();
FuzzerInjectionPoint(112);
        } catch(e107) {
FuzzerInjectionPoint(113);
            const t112 = e107.constructor;
FuzzerInjectionPoint(114);
            t112();
FuzzerInjectionPoint(115);
        }
FuzzerInjectionPoint(116);
    }

}