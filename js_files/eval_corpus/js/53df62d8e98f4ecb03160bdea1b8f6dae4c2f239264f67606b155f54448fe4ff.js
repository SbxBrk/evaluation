
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = this.constructor;
FuzzerInjectionPoint(4);
    JSON.stringify(Uint8ClampedArray);
FuzzerInjectionPoint(5);
    try { new v6(a2); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(8);