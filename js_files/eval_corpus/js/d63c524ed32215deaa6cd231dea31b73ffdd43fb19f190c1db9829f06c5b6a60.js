
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3721);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(3);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(4);
function f8(a9) {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f8[Symbol.species] = f8;
FuzzerInjectionPoint(8);
v7.constructor = f8;
FuzzerInjectionPoint(9);
v7.slice();
FuzzerInjectionPoint(10);