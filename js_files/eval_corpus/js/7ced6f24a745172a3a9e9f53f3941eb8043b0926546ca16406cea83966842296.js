
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = new BigInt64Array(128);
FuzzerInjectionPoint(4);
    v6.includes(v6[7]);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0(F0, F0);
FuzzerInjectionPoint(7);