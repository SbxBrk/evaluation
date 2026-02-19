
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(Int16Array);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return Int32Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3[Symbol.species] = Int16Array;
FuzzerInjectionPoint(6);
v2.constructor = f3;
FuzzerInjectionPoint(7);
v2.slice();
FuzzerInjectionPoint(8);