
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor().performance.measureMemory();
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F4();
FuzzerInjectionPoint(6);