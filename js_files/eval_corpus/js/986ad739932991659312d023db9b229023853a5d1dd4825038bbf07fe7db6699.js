
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
[2147483649];
FuzzerInjectionPoint(3);
[9007199254740990,268435440,3,2147483647,-65535];
FuzzerInjectionPoint(4);
[4,923848267,257,-8,1073741825];
FuzzerInjectionPoint(5);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(6);
(185)[79];
FuzzerInjectionPoint(7);
const v21 = ([BigUint64Array]).concat(BigUint64Array);
FuzzerInjectionPoint(8);
v21.includes(v21);
FuzzerInjectionPoint(9);
function F23() {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    const v26 = /[-123]/msgiy;
FuzzerInjectionPoint(12);
    [-0.812183441143933,985315.9155150589,2.0,-0.004237010880142833,Infinity,-1000000000000.0,-3.0];
FuzzerInjectionPoint(13);
    v26[3724] >>>= 4;
FuzzerInjectionPoint(14);
    this.b = -1584672705;
FuzzerInjectionPoint(15);
    this.h = -1584672705;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v29 = new F23();
FuzzerInjectionPoint(18);
v29 % "message";
FuzzerInjectionPoint(19);
function f31() {
FuzzerInjectionPoint(20);
    const v32 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(22);
        const v34 = v32[v33];
FuzzerInjectionPoint(23);
        v34 * v34;
FuzzerInjectionPoint(24);
        Math.hypot();
FuzzerInjectionPoint(25);
        Math.floor(-9007199254740990);
FuzzerInjectionPoint(26);
        Math.cosh(Float32Array);
FuzzerInjectionPoint(27);
        -9007199254740990 << Float32Array;
FuzzerInjectionPoint(28);
        Math.sinh(Float32Array);
FuzzerInjectionPoint(29);
        Math.cosh();
FuzzerInjectionPoint(30);
        const v44 = v34 != v34;
FuzzerInjectionPoint(31);
        v44 || v44;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    -4294967295 || -4294967295;
FuzzerInjectionPoint(34);
    undefined ?? undefined;
FuzzerInjectionPoint(35);
    return f31;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f31();
FuzzerInjectionPoint(38);
f31();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(40);
const v52 = f31();
FuzzerInjectionPoint(41);
function f53() {
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
Object.defineProperty(v52, "constructor", { enumerable: true, get: f53 });
FuzzerInjectionPoint(44);
try { v52(); } catch (e) {}
FuzzerInjectionPoint(45);