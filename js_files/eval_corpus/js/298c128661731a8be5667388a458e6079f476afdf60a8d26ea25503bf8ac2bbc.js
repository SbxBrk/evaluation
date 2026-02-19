
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-268435456,-1,6];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = this.constructor;
FuzzerInjectionPoint(5);
    const v6 = delete v0[536870887];
FuzzerInjectionPoint(6);
    v6 == v6;
FuzzerInjectionPoint(7);
    try { new v5(); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = new F1(v0, v0);
FuzzerInjectionPoint(10);
const v10 = new F1();
FuzzerInjectionPoint(11);
new F1(v10, v9);
FuzzerInjectionPoint(12);