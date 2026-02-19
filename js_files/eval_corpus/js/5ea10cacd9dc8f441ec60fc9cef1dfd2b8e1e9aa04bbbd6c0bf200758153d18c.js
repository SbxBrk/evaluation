
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?=.)/vs;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return 0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
const v6 = new Date();
FuzzerInjectionPoint(7);
v6.setUTCFullYear(v1);
FuzzerInjectionPoint(8);