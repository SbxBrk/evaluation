
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = this.constructor;
FuzzerInjectionPoint(4);
    v6.b = a4;
FuzzerInjectionPoint(5);
    v6.b = v6;
FuzzerInjectionPoint(6);
    try { new v6(-321066.4472580489); } catch (e) {}
FuzzerInjectionPoint(7);
    a4 >= a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F2.b = -16044;
FuzzerInjectionPoint(10);
new F2(-321066.4472580489);
FuzzerInjectionPoint(11);
new F2();
FuzzerInjectionPoint(12);