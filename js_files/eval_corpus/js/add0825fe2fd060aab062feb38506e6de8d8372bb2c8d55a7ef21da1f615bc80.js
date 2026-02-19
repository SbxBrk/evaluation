
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return "63515";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = ["63515",f2];
FuzzerInjectionPoint(5);
v4.flat(v4).concat(Infinity);
FuzzerInjectionPoint(6);