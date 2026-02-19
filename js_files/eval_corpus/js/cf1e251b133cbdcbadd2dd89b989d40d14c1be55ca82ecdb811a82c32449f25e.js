
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(2);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
const v13 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
const v14 = new Float64Array(v13);
FuzzerInjectionPoint(5);
v14.fill(149);
FuzzerInjectionPoint(6);
function f16() {
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f16[Symbol.species] = f16;
FuzzerInjectionPoint(10);
v14.constructor = f16;
FuzzerInjectionPoint(11);
v14.slice();
FuzzerInjectionPoint(12);