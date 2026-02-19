
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v8 = new Float64Array(v7);
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    return v7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f9[Symbol.species] = Uint32Array;
FuzzerInjectionPoint(7);
v8.constructor = f9;
FuzzerInjectionPoint(8);
v8.slice();
FuzzerInjectionPoint(9);