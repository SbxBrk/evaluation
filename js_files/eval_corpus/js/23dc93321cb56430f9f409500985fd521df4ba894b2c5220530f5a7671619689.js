
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(5);
v4.supportedLocalesOf(f0);
FuzzerInjectionPoint(6);
new v4();
FuzzerInjectionPoint(7);