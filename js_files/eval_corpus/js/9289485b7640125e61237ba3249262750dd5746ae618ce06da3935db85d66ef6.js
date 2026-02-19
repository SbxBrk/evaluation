
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array("64");
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3[Symbol.species] = f3;
FuzzerInjectionPoint(6);
v2.constructor = f3;
FuzzerInjectionPoint(7);
v2.slice();
FuzzerInjectionPoint(8);