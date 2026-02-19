
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(1024, { maxByteLength: 1251 });
FuzzerInjectionPoint(4);
const v12 = new Float64Array(v11);
FuzzerInjectionPoint(5);
v12.fill(1251);
FuzzerInjectionPoint(6);
function f14() {
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f14[Symbol.species] = f14;
FuzzerInjectionPoint(10);
v12.constructor = f14;
FuzzerInjectionPoint(11);
v12.slice();
FuzzerInjectionPoint(12);