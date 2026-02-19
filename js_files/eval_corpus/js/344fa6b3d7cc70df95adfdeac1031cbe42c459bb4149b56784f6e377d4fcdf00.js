
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3976);
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v13 = constructor().Intl.Locale.prototype;
FuzzerInjectionPoint(5);
    try { v2.toLocaleString(v13, v13); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3();
FuzzerInjectionPoint(8);