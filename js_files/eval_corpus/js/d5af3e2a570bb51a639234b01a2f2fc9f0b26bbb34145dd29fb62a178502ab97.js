
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v4 = { ...v3 };
FuzzerInjectionPoint(3);
new Int32Array(2519);
FuzzerInjectionPoint(4);
const v11 = new Uint32Array(16);
FuzzerInjectionPoint(5);
v11[1] ^= 65535;
FuzzerInjectionPoint(6);
const v14 = new Float32Array(1024);
FuzzerInjectionPoint(7);
[2147483649];
FuzzerInjectionPoint(8);
[9007199254740990,268435440,3,2147483647,-65535];
FuzzerInjectionPoint(9);
Symbol.isConcatSpreadable;
FuzzerInjectionPoint(10);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(11);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(12);
[185,185];
FuzzerInjectionPoint(13);
[BigUint64Array];
FuzzerInjectionPoint(14);
const v29 = [BigUint64Array];
FuzzerInjectionPoint(15);
v29[Symbol] = 185;
FuzzerInjectionPoint(16);
let v31;
FuzzerInjectionPoint(17);
try { v31 = v29.concat(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(18);
v31.includes(v31);
FuzzerInjectionPoint(19);
[185,v29];
FuzzerInjectionPoint(20);
function F34() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    const v37 = /[-123]/msgiy;
FuzzerInjectionPoint(23);
    Uint8ClampedArray[643] = Uint8ClampedArray;
FuzzerInjectionPoint(24);
    [Uint8ClampedArray,Float64Array,Uint8ClampedArray,1153,Uint8ClampedArray];
FuzzerInjectionPoint(25);
    const v43 = [-0.812183441143933,985315.9155150589,2.0,-0.004237010880142833,Infinity,-1000000000000.0,-3.0];
FuzzerInjectionPoint(26);
    v37[3724] >>>= 4;
FuzzerInjectionPoint(27);
    v37.__proto__ = v43;
FuzzerInjectionPoint(28);
    this.h = -1584672705;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v44 = new F34();
FuzzerInjectionPoint(31);
function F45() {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
function F47(a49, a50, a51) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
    a49[2] = a49;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
v44 % "message";
FuzzerInjectionPoint(39);
function f53() {
FuzzerInjectionPoint(40);
    const v54 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(41);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(42);
        v55 & v55;
FuzzerInjectionPoint(43);
        const v57 = v54[v55];
FuzzerInjectionPoint(44);
        const v64 = [536870912,4] >> 45324;
FuzzerInjectionPoint(45);
        Math.log1p(45324);
FuzzerInjectionPoint(46);
        Math.log2(v64);
FuzzerInjectionPoint(47);
        Math.hypot();
FuzzerInjectionPoint(48);
        Math.floor(-9007199254740990);
FuzzerInjectionPoint(49);
        Math.cosh(v14);
FuzzerInjectionPoint(50);
        Math.sinh();
FuzzerInjectionPoint(51);
        Math.cosh(8.17160696932495e+306);
FuzzerInjectionPoint(52);
        const v72 = v57 != v57;
FuzzerInjectionPoint(53);
        v72 || v72;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    -4294967295 || -4294967295;
FuzzerInjectionPoint(56);
    undefined ?? undefined;
FuzzerInjectionPoint(57);
    return f53;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f53();
FuzzerInjectionPoint(60);
f53();
FuzzerInjectionPoint(61);
%OptimizeMaglevOnNextCall(f53);
FuzzerInjectionPoint(62);
function f80() {
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
new Uint8Array(408);
FuzzerInjectionPoint(65);
new Uint8ClampedArray();
FuzzerInjectionPoint(66);
Object.defineProperty(f53, "constructor", { enumerable: true, get: f80 });
FuzzerInjectionPoint(67);
try { f53(); } catch (e) {}
FuzzerInjectionPoint(68);