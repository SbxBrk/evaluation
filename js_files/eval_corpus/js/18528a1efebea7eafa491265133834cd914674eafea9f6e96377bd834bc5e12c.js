
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = this.constructor;
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = new v3(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v8 = new Proxy(Uint32Array, {});
FuzzerInjectionPoint(7);
    v4 in v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);