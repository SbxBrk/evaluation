
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
const v13 = new Float64Array(v12);
FuzzerInjectionPoint(5);
function f14() {
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f14[Symbol.species] = f14;
FuzzerInjectionPoint(9);
v13.constructor = f14;
FuzzerInjectionPoint(10);
v13.slice();
FuzzerInjectionPoint(11);