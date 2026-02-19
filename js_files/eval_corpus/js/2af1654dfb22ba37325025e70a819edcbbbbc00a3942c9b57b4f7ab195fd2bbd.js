
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v5(-321066.4472580489, this, -321066.4472580489); } catch (e) {}
FuzzerInjectionPoint(5);
    a3 >= a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F1(-321066.4472580489, -321066.4472580489);
FuzzerInjectionPoint(8);
new F1();
FuzzerInjectionPoint(9);
([-1000000.0,-2.220446049250313e-16,1e-15]).toLocaleString();
FuzzerInjectionPoint(10);