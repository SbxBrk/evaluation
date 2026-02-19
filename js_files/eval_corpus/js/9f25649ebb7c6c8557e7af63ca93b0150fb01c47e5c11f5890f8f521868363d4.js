
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(1251);
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(v2);
FuzzerInjectionPoint(3);
const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
const v11 = new Float64Array(v10);
FuzzerInjectionPoint(5);
function f12() {
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f12[Symbol.species] = f12;
FuzzerInjectionPoint(9);
v11.constructor = f12;
FuzzerInjectionPoint(10);
v11.slice();
FuzzerInjectionPoint(11);