
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        WeakSet.add(a1, f0, WeakSet);
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        e5.stack;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return WeakSet;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
JSON.stringify(f0, f0);
FuzzerInjectionPoint(10);