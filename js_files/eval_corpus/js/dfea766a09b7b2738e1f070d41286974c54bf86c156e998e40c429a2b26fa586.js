
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(2);
const v5 = new Int32Array(v3);
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    return Float64Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f6[Symbol.species] = Float64Array;
FuzzerInjectionPoint(7);
v5.constructor = f6;
FuzzerInjectionPoint(8);
v5.slice();
FuzzerInjectionPoint(9);