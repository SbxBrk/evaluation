
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return 24088n ** 24088n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet.valueOf = f1;
FuzzerInjectionPoint(5);
({ 105: 4085n })[105].constructor.asUintN(16, WeakSet);
FuzzerInjectionPoint(6);