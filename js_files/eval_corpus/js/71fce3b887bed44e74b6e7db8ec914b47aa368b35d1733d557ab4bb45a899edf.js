
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    ({}).constructor.freeze(v1);
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);