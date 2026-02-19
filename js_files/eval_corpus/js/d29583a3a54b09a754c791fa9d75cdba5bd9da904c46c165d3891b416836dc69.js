
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    constructor().performance.measureMemory();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f0();
FuzzerInjectionPoint(5);
new BigUint64Array(1849247176);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
gc();
FuzzerInjectionPoint(8);