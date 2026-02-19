
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    const v7 = new Proxy(v5, v5);
FuzzerInjectionPoint(5);
    Object.isFrozen(v7);
FuzzerInjectionPoint(6);
    const v10 = this.constructor;
FuzzerInjectionPoint(7);
    try { new v10(); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0(F0, F0, F0);
FuzzerInjectionPoint(10);