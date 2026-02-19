
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(4.0);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return 9007199254740991;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
v2[3] = v2;
FuzzerInjectionPoint(7);