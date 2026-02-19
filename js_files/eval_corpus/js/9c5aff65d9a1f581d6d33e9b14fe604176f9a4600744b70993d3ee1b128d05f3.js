
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    2147483647 in arguments;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F1(2147483647, 2147483647);
FuzzerInjectionPoint(6);