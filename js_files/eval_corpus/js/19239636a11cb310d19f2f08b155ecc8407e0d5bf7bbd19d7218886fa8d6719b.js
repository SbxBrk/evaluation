
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -1024;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
const v6 = [1.7976931348623157e+308,-5.266367942750774,754.0102392332944,Infinity,-1e-15,-Infinity,1.0,729472.60196049,-3.3016059784321214,958.2056563448953];
FuzzerInjectionPoint(9);
const v7 = [0.679041317187774,-853844.685202511,0.3128148896200086,-7.744861363870103e+305,-1000.0,0.0,1000.0];
FuzzerInjectionPoint(10);
const v8 = [-1000000000.0,-0.5720044366336925,-2.2250738585072014e-308];
FuzzerInjectionPoint(11);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(12);
    a13.a = a13;
FuzzerInjectionPoint(13);
    a14.a = a14;
FuzzerInjectionPoint(14);
    const v17 = a16?.constructor;
FuzzerInjectionPoint(15);
    try { new v17(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v39 = {

        get b() {
FuzzerInjectionPoint(18);
            v3 **= v3;
FuzzerInjectionPoint(19);
            const v20 = %WasmArray();
FuzzerInjectionPoint(20);
            v20[13] = a15;
FuzzerInjectionPoint(21);
            new WeakMap();
FuzzerInjectionPoint(22);
            (this >> -13298n) ** a13;
FuzzerInjectionPoint(23);
            gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(24);
            const v34 = new BigInt64Array();
FuzzerInjectionPoint(25);
            v34.slice(BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(26);
            Math.exp("003");
FuzzerInjectionPoint(27);
            return a16;
FuzzerInjectionPoint(28);
        },

    };
FuzzerInjectionPoint(30);
    v39.c = v39;
FuzzerInjectionPoint(31);
    return v39;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
try { f12(f12, f12, v4, f12); } catch (e) {}
FuzzerInjectionPoint(34);
const v42 = f12(v5, v3, 1000n, v5)?.__lookupGetter__;
FuzzerInjectionPoint(35);
const v46 = new Uint32Array(3127);
FuzzerInjectionPoint(36);
const v49 = new BigInt64Array(2455);
FuzzerInjectionPoint(37);
function f50() {
FuzzerInjectionPoint(38);
    return v46;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
function f51(a52, a53, a54, a55) {
FuzzerInjectionPoint(41);
    a53 & a53;
FuzzerInjectionPoint(42);
    a55.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(43);
    const v68 = {

        get g() {
FuzzerInjectionPoint(45);
            const v62 = 3 || 3;
FuzzerInjectionPoint(46);
            !this;
FuzzerInjectionPoint(47);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(48);
            6 >>> 3;
FuzzerInjectionPoint(49);
            Math.log(6);
FuzzerInjectionPoint(50);
            return v62 || v62;
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    return v68;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
let v69 = f51(256, 256, v49, v46);
FuzzerInjectionPoint(56);
const v70 = f50();
FuzzerInjectionPoint(57);
f50();
FuzzerInjectionPoint(58);
let v72 = f50();
FuzzerInjectionPoint(59);
[v69,v72,...BigInt64Array] = v70;
FuzzerInjectionPoint(60);
const v73 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(61);
const v75 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(62);
try { v75.concat(v72); } catch (e) {}
FuzzerInjectionPoint(63);
class C77 {

    2981 = v8;

    static #o(a79, a80, a81, a82) {
FuzzerInjectionPoint(66);
        for (let v83 = 0; v83 < 32; v83++) {
FuzzerInjectionPoint(67);
            v75["p" + v83] = v83;
FuzzerInjectionPoint(68);
        }
FuzzerInjectionPoint(69);
        return v73;
FuzzerInjectionPoint(70);
    }

    9 = 1000n;

    static 9 = v7;

    static 6 = v73;

}
FuzzerInjectionPoint(75);
C77.name = C77;
FuzzerInjectionPoint(76);
const v86 = new C77();
FuzzerInjectionPoint(77);
const v87 = %WasmArray();
FuzzerInjectionPoint(78);
let v88;
FuzzerInjectionPoint(79);
try { v88 = v7.toSpliced(v86, ...v8, ...1000n, v87); } catch (e) {}
FuzzerInjectionPoint(80);
function F89(a91, a92, a93) {
FuzzerInjectionPoint(81);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(82);
    a92 ?? a92;
FuzzerInjectionPoint(83);
    this.c = v88;
FuzzerInjectionPoint(84);
    this.a = 1137335585n;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
try { new v42(v4); } catch (e) {}
FuzzerInjectionPoint(87);
const v96 = f12(v3, v8, 61178n, v5);
FuzzerInjectionPoint(88);
const v98 = f12(v5, v7, 1000n, v4)?.__lookupGetter__;
FuzzerInjectionPoint(89);
try { new v98(v5); } catch (e) {}
FuzzerInjectionPoint(90);
614 !== 614;
FuzzerInjectionPoint(91);
Float32Array.e = Float32Array;
FuzzerInjectionPoint(92);
try { Int8Array.call(F0); } catch (e) {}
FuzzerInjectionPoint(93);
class C111 {

    static {
FuzzerInjectionPoint(95);
    }

    #a = 0.49564533636201014;

    constructor(a114, a115) {
FuzzerInjectionPoint(98);
        const v117 = new Uint16Array(3127, 10, 243);
FuzzerInjectionPoint(99);
        class C118 {

        }
FuzzerInjectionPoint(101);
        let [v119,,v120] = v117;
FuzzerInjectionPoint(102);
        C118.prototype;
FuzzerInjectionPoint(103);
        const v122 = {};
FuzzerInjectionPoint(104);
    }

    get e() {
FuzzerInjectionPoint(106);
        for (; 10;) {
FuzzerInjectionPoint(107);
            const v127 = new Uint32Array(v6, 10, 10);
FuzzerInjectionPoint(108);
            f12(v127, Uint32Array, v127, 3127);
FuzzerInjectionPoint(109);
            %PrepareFunctionForOptimization(f12);
FuzzerInjectionPoint(110);
            f12(v127, Uint32Array, v127, 3127);
FuzzerInjectionPoint(111);
            f12(v127, Uint32Array, v127, 3127);
FuzzerInjectionPoint(112);
            %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(113);
            f12(v127, Uint32Array, v127, 3127);
FuzzerInjectionPoint(114);
        }
FuzzerInjectionPoint(115);
    }

}
FuzzerInjectionPoint(117);
let v134;
FuzzerInjectionPoint(118);
try { v134 = new C111(); } catch (e) {}
FuzzerInjectionPoint(119);
try { new BigUint64Array(243, Float32Array, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(120);
const v141 = /\11/msgiy;
FuzzerInjectionPoint(121);
with (v141) {
FuzzerInjectionPoint(122);
    try { new Uint8ClampedArray(Uint8ClampedArray, BigUint64Array, source); } catch (e) {}
FuzzerInjectionPoint(123);
    const v147 = new WeakSet();
FuzzerInjectionPoint(124);
    Date.UTC(-9007199254740991);
FuzzerInjectionPoint(125);
    function f154(a155, a156, a157) {
FuzzerInjectionPoint(126);
        const v158 = {

            3947: a155,

            [1467691842n]: a155,

            68: a156,

            256: -65536n,

            [a155]: "exec",

        };
FuzzerInjectionPoint(133);
    }
FuzzerInjectionPoint(134);
    f154(1467691842n);
FuzzerInjectionPoint(135);
    const v160 = v147?.constructor;
FuzzerInjectionPoint(136);
    let v161;
FuzzerInjectionPoint(137);
    try { v161 = new v160(); } catch (e) {}
FuzzerInjectionPoint(138);
    function f162(a163, a164) {
FuzzerInjectionPoint(139);
        const v170 = {

            f: WeakSet,

            valueOf(a166, a167) {
FuzzerInjectionPoint(142);
                gc();
FuzzerInjectionPoint(143);
                return 10;
FuzzerInjectionPoint(144);
            },

        };
FuzzerInjectionPoint(146);
        return BigUint64Array;
FuzzerInjectionPoint(147);
    }
FuzzerInjectionPoint(148);
    try {
FuzzerInjectionPoint(149);
        f12(v161, v3, 61178n, v96);
FuzzerInjectionPoint(150);
    } catch(e172) {
FuzzerInjectionPoint(151);
    }
FuzzerInjectionPoint(152);
    v141.flags %= v134;
FuzzerInjectionPoint(153);
}