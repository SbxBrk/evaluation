
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 268435441 };
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1024, v4);
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f8[Symbol.species] = Float32Array;
FuzzerInjectionPoint(8);
v7.constructor = f8;
FuzzerInjectionPoint(9);
v7.slice();
FuzzerInjectionPoint(10);