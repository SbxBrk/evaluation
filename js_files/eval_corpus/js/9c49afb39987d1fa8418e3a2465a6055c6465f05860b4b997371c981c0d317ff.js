
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F14() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function* f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(4);
        yield* Int8Array;
FuzzerInjectionPoint(5);
        return arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f18();
FuzzerInjectionPoint(8);
    t6[Symbol] = 0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F14();
FuzzerInjectionPoint(11);