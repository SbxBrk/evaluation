
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
[-64022,10000,2147483649,2147483649,10];
FuzzerInjectionPoint(3);
let v3 = [-56708,0,8,9223372036854775807,268435441,-2,1170791640,5];
FuzzerInjectionPoint(4);
const v4 = [-65537,0,-5,-15,19342,-11,1073741824,1299861786,43845];
FuzzerInjectionPoint(5);
try { v4.toString(); } catch (e) {}
FuzzerInjectionPoint(6);
-268435456 >>> -268435456;
FuzzerInjectionPoint(7);
let v11 = -1953225673;
FuzzerInjectionPoint(8);
v11--;
FuzzerInjectionPoint(9);
class C14 {

    static #p(a16, a17, a18, a19) {
FuzzerInjectionPoint(11);
        try { this.getUTCMonth(-1); } catch (e) {}
FuzzerInjectionPoint(12);
        return a17;
FuzzerInjectionPoint(13);
    }

    2 = 44920;

    e;

    static #toString(a25, a26, a27) {
FuzzerInjectionPoint(17);
        v3 = a27;
FuzzerInjectionPoint(18);
        a26.h &&= a26;
FuzzerInjectionPoint(19);
        return -268435456;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
C14.prototype = C14;
FuzzerInjectionPoint(23);
new C14();
FuzzerInjectionPoint(24);
new C14();
FuzzerInjectionPoint(25);
const v30 = new C14();
FuzzerInjectionPoint(26);
function f31() {
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new Set();
FuzzerInjectionPoint(29);
const v36 = new BigInt64Array(1120);
FuzzerInjectionPoint(30);
let v38 = 2147483647;
FuzzerInjectionPoint(31);
v36.valueOf = f31;
FuzzerInjectionPoint(32);
v36.length **= v38;
FuzzerInjectionPoint(33);
const v41 = new Uint16Array(10);
FuzzerInjectionPoint(34);
const v44 = new Uint32Array(14);
FuzzerInjectionPoint(35);
1543 - 1543;
FuzzerInjectionPoint(36);
Float32Array.e = Float32Array;
FuzzerInjectionPoint(37);
new Float32Array(1543);
FuzzerInjectionPoint(38);
SharedArrayBuffer.name = SharedArrayBuffer;
FuzzerInjectionPoint(39);
const v54 = new SharedArrayBuffer(85, { maxByteLength: 85 });
FuzzerInjectionPoint(40);
try { new Int8Array(-65536, -14, v36); } catch (e) {}
FuzzerInjectionPoint(41);
const v57 = new Int8Array(v54);
FuzzerInjectionPoint(42);
v57[45];
FuzzerInjectionPoint(43);
class C60 extends Date {

    constructor(a62) {
FuzzerInjectionPoint(45);
        super(v38);
FuzzerInjectionPoint(46);
        v38 %= -4294967295;
FuzzerInjectionPoint(47);
        for (let v63 = 0; v63 < 100; v63++) {
FuzzerInjectionPoint(48);
            Date(v38);
FuzzerInjectionPoint(49);
        }
FuzzerInjectionPoint(50);
        v41.__proto__ = v44;
FuzzerInjectionPoint(51);
        Object.defineProperty(this, "f", { configurable: true, set: f31 });
FuzzerInjectionPoint(52);
        const v65 = new Uint32Array(C60);
FuzzerInjectionPoint(53);
        try { v65.filter(v65); } catch (e) {}
FuzzerInjectionPoint(54);
        %VerifyType(this);
FuzzerInjectionPoint(55);
        -9007199254740991 + -9007199254740991;
FuzzerInjectionPoint(56);
        Math.atan2(v41, -9007199254740991);
FuzzerInjectionPoint(57);
        -4294967295 / -9007199254740991;
FuzzerInjectionPoint(58);
        let v74 = Math.log(v41);
FuzzerInjectionPoint(59);
        v74++;
FuzzerInjectionPoint(60);
        ~7.148771486947083e+307;
FuzzerInjectionPoint(61);
    }

}
FuzzerInjectionPoint(63);
function f77() {
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
if (v57 != v11) {
FuzzerInjectionPoint(66);
} else {
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
const v79 = [-Infinity,-3.0,-908.1986560703774,0.01019690004653151,-1.243461724394417e+307,1.0,1.6051524406560897e+308,-1000.0,NaN];
FuzzerInjectionPoint(69);
try { v79.copyWithin(1543, f31); } catch (e) {}
FuzzerInjectionPoint(70);
[-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity];
FuzzerInjectionPoint(71);
const v83 = {};
FuzzerInjectionPoint(72);
try { new Uint32Array(v57, -65536, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(73);
const v89 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x05, 0x05, 0xA8, 0xEA, 0x0F, 0x06, 0x12, 0x02, 0x7E, 0x00,

    0x42, 0xC1, 0xFF, 0xD8, 0xDC, 0x07, 0x0B, 0x7D, 0x01, 0x43,

    0xEF, 0x83, 0x31, 0xC0, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77,

    0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x67, 0x31, 0x03, 0x01,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(82);
const v90 = v89?.constructor;
FuzzerInjectionPoint(83);
try { new v90(v30); } catch (e) {}
FuzzerInjectionPoint(84);
function f92(a93) {
FuzzerInjectionPoint(85);
    const v94 = {};
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(88);
class C102 {

    static {
FuzzerInjectionPoint(90);
    }

}
FuzzerInjectionPoint(92);
function f104() {
FuzzerInjectionPoint(93);
}
FuzzerInjectionPoint(94);
class C105 {

}
FuzzerInjectionPoint(96);
class C106 extends C105 {

}
FuzzerInjectionPoint(98);
const v107 = {};
FuzzerInjectionPoint(99);
const v110 = new Int32Array(3);
FuzzerInjectionPoint(100);
function F111() {
FuzzerInjectionPoint(101);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(102);
    try {
FuzzerInjectionPoint(103);
    } catch(e113) {
FuzzerInjectionPoint(104);
    }
FuzzerInjectionPoint(105);
    class C114 {

    }
FuzzerInjectionPoint(107);
    C114.name;
FuzzerInjectionPoint(108);
}
FuzzerInjectionPoint(109);
new F111();
FuzzerInjectionPoint(110);
-3.842776248700382 ^ -3.842776248700382;
FuzzerInjectionPoint(111);
for (const v119 in v110) {
FuzzerInjectionPoint(112);
}