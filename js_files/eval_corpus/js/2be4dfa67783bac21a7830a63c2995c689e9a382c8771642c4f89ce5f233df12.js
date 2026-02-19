
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v7(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = new ArrayBuffer(v7);
FuzzerInjectionPoint(7);
    new DataView(v10, v0);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1(F1, v0, v0, F1);
FuzzerInjectionPoint(10);