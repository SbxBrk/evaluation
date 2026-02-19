
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    const t0 = 268435456;
FuzzerInjectionPoint(5);
    t0(this);
FuzzerInjectionPoint(6);
    } catch (e) {}
FuzzerInjectionPoint(7);
    const v6 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(11);
new F2(0, ...v10);
FuzzerInjectionPoint(12);