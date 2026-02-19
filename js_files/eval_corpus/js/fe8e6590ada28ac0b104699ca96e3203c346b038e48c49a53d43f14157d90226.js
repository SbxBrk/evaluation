
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.002965286087766e+308,4.0,0.3657290736409018];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v6(a3); } catch (e) {}
FuzzerInjectionPoint(6);
    a3.flat();
FuzzerInjectionPoint(7);
    this.d = a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F1(v0);
FuzzerInjectionPoint(10);