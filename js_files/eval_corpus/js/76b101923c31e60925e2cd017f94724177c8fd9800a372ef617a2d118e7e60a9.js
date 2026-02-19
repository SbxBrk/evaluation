
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = new Int8Array(4096);
FuzzerInjectionPoint(4);
    for (const v5 in v4) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    [];
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);