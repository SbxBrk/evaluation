
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(v4, F0, a2, F0, v4); } catch (e) {}
FuzzerInjectionPoint(5);
    this >= a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = new F0(F0, F0);
FuzzerInjectionPoint(8);
new F0(v7, F0);
FuzzerInjectionPoint(9);