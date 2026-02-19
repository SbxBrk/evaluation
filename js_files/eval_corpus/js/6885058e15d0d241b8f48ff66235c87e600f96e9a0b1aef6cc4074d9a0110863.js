
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(v4); } catch (e) {}
FuzzerInjectionPoint(5);
    const v10 = new Proxy(Math, {});
FuzzerInjectionPoint(6);
    v10 instanceof Int8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);