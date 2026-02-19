
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v5(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let i9 = 0, i10 = 10; i9 < i10; i9++, i10--) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0(F0, F0, F0);
FuzzerInjectionPoint(9);