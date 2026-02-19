
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 18;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet.toString = f3;
FuzzerInjectionPoint(5);
(-9007199254740991).toExponential(WeakSet);
FuzzerInjectionPoint(6);