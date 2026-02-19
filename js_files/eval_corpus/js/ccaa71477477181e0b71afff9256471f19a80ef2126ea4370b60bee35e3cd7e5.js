
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    11n ** a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F2(11n, 63930n);
FuzzerInjectionPoint(6);