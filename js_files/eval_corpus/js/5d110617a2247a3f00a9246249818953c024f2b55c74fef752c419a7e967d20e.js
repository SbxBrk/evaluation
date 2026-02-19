
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(5);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return 5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4[Symbol.species] = Float32Array;
FuzzerInjectionPoint(6);
v3.constructor = f4;
FuzzerInjectionPoint(7);
v3.slice();
FuzzerInjectionPoint(8);