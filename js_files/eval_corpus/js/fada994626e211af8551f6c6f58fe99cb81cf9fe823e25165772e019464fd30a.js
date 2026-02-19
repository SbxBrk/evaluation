
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(v4); } catch (e) {}
FuzzerInjectionPoint(5);
    const v9 = new Proxy(Uint32Array, {});
FuzzerInjectionPoint(6);
    "function" in v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1();
FuzzerInjectionPoint(9);