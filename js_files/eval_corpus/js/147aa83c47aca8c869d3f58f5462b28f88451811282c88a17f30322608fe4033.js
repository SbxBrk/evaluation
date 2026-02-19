
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = {};
FuzzerInjectionPoint(4);
    const v8 = v7.constructor;
FuzzerInjectionPoint(5);
    v8.writable = 11;
FuzzerInjectionPoint(6);
    v8.defineProperty(v8, v7, v8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(9);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(10);