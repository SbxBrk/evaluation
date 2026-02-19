
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v16 = {

        ..."expm1",

        set g(a5) {
FuzzerInjectionPoint(5);
            a5.d = a5;
FuzzerInjectionPoint(6);
        },

        e: "expm1",

        set c(a7) {
FuzzerInjectionPoint(9);
            ({"e":a7,} = this);
FuzzerInjectionPoint(10);
            const v8 = void -5;
FuzzerInjectionPoint(11);
            function F9(a11, a12) {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v14 = new F9(F9, F9(v8, -5));
FuzzerInjectionPoint(15);
            new F9(4.0, v14);
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f0();
FuzzerInjectionPoint(21);
const v18 = f0();
FuzzerInjectionPoint(22);
const v19 = f0();
FuzzerInjectionPoint(23);
const v20 = [2.0,0.13925184993639583,-534.9478000837169,0.6557120622901622];
FuzzerInjectionPoint(24);
const v21 = [443077.3732025167,-898.047680697412,3.929597539720728,-369.131126095878];
FuzzerInjectionPoint(25);
const v22 = v21[2];
FuzzerInjectionPoint(26);
const v23 = [3.0,-3.472361506740091,2.2250738585072014e-308,-446934.04075867264,1000000.0,0.9009469252359693,-0.0,-1000000.0,-2.8363296693349805e+306,NaN];
FuzzerInjectionPoint(27);
function F24(a26, a27, a28) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    a26[9];
FuzzerInjectionPoint(30);
    a27.e;
FuzzerInjectionPoint(31);
    a28[2] = a28;
FuzzerInjectionPoint(32);
    this.f = f0;
FuzzerInjectionPoint(33);
    this.a = a27;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v31 = new F24(v23, v17, v19);
FuzzerInjectionPoint(36);
new F24(v20, v19, v19);
FuzzerInjectionPoint(37);
new F24(v23, v17, v18);
FuzzerInjectionPoint(38);
Float32Array[23] = Float32Array;
FuzzerInjectionPoint(39);
try { Uint32Array.copyWithin(v23, v21); } catch (e) {}
FuzzerInjectionPoint(40);
const v41 = new Uint32Array(64);
FuzzerInjectionPoint(41);
-256n / -256n;
FuzzerInjectionPoint(42);
-1n << -1n;
FuzzerInjectionPoint(43);
v22.h = Uint8Array;
FuzzerInjectionPoint(44);
Uint8Array.a = Uint8Array;
FuzzerInjectionPoint(45);
const v53 = Float64Array.length;
FuzzerInjectionPoint(46);
const v54 = new Float64Array(1);
FuzzerInjectionPoint(47);
const v55 = v54?.some;
FuzzerInjectionPoint(48);
try { new v55(v31); } catch (e) {}
FuzzerInjectionPoint(49);
([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(50);
class C60 {

    2227607860 = -4294967297;

}
FuzzerInjectionPoint(53);
try { new C60(); } catch (e) {}
FuzzerInjectionPoint(54);
const v62 = /abc?/musg;
FuzzerInjectionPoint(55);
const v63 = /W/dsgi;
FuzzerInjectionPoint(56);
const v64 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(57);
const v65 = v64.hasIndices;
FuzzerInjectionPoint(58);
function f66(a67, a68) {
FuzzerInjectionPoint(59);
    const v69 = a67.flags;
FuzzerInjectionPoint(60);
    v69 == v69;
FuzzerInjectionPoint(61);
    a67.dotAll = a67;
FuzzerInjectionPoint(62);
    const v74 = {

        105: a67,

        __proto__: v63,

        p(a72) {
FuzzerInjectionPoint(66);
            super.d ||= a72;
FuzzerInjectionPoint(67);
            return a67;
FuzzerInjectionPoint(68);
        },

    };
FuzzerInjectionPoint(70);
    v74[105] = v74;
FuzzerInjectionPoint(71);
    v74[105];
FuzzerInjectionPoint(72);
    function F76(a78, a79, a80) {
FuzzerInjectionPoint(73);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(74);
        const v81 = this.constructor;
FuzzerInjectionPoint(75);
        try { new v81(F76, this, a80); } catch (e) {}
FuzzerInjectionPoint(76);
        a78.ignoreCase;
FuzzerInjectionPoint(77);
        a79.dotAll = a79;

        const v84 = a68.dotAll;

        v84 && v84;

        this.f = a78;

    }
FuzzerInjectionPoint(82);
    try { new v65(64, v41, 64); } catch (e) {}
FuzzerInjectionPoint(83);
    new F76(v63, v63);
FuzzerInjectionPoint(84);
    const v88 = new F76(v62, a68, v62);
FuzzerInjectionPoint(85);
    v88.c = v88;
FuzzerInjectionPoint(86);
    const v89 = v88.f;
FuzzerInjectionPoint(87);
    v89.b = v89;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v91 = new Uint16Array();
FuzzerInjectionPoint(90);
v91.buffer.transfer();
FuzzerInjectionPoint(91);
class C94 {

}
FuzzerInjectionPoint(93);
try { new C94(); } catch (e) {}
FuzzerInjectionPoint(94);
let v96;
FuzzerInjectionPoint(95);
try { v96 = v53.toString(); } catch (e) {}
FuzzerInjectionPoint(96);
v96.split(-1n, v54);
FuzzerInjectionPoint(97);
Object.defineProperty(f66, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(98);
const v98 = f66(v63, v64);
FuzzerInjectionPoint(99);
v98 ?? v98;
FuzzerInjectionPoint(100);
const v100 = v62.__proto__;
FuzzerInjectionPoint(101);
v54.hasIndices;
FuzzerInjectionPoint(102);
v100.c = f66;
FuzzerInjectionPoint(103);
v100.c = v100;

f66(v100, f66);
FuzzerInjectionPoint(105);
const v103 = f66(v100, f66);
FuzzerInjectionPoint(106);
try { v103.p(); } catch (e) {}
FuzzerInjectionPoint(107);
%OptimizeMaglevOnNextCall(f66);
FuzzerInjectionPoint(108);
const v105 = f66(v64, v62);
FuzzerInjectionPoint(109);
v105 ?? v105;
FuzzerInjectionPoint(110);
v105 ?? v105;
FuzzerInjectionPoint(111);
let v108 = "string";
FuzzerInjectionPoint(112);
v108--;
FuzzerInjectionPoint(113);
let v110;
FuzzerInjectionPoint(114);
try { v110 = v62.slice(); } catch (e) {}
FuzzerInjectionPoint(115);
v110 ?? v96;

1 >> 1;
FuzzerInjectionPoint(117);
1 !== 1;

class C115 {

    constructor(a117, a118) {
FuzzerInjectionPoint(120);
    }

}
FuzzerInjectionPoint(122);
try { new C115(v31, -256n); } catch (e) {}