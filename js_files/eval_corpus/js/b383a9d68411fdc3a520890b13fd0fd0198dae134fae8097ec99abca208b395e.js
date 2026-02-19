
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    const v8 = new Proxy(v6, v6);
FuzzerInjectionPoint(7);
    Object.seal(v8);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0(F0, F0);
FuzzerInjectionPoint(10);