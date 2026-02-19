
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    arguments[2] = arguments;
FuzzerInjectionPoint(3);
    return arguments;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = f0();
FuzzerInjectionPoint(6);
delete t4[2];
FuzzerInjectionPoint(7);