
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v7(255); } catch (e) {}
FuzzerInjectionPoint(5);
    this.d = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(2098);
FuzzerInjectionPoint(8);
new F3(2147483648);
FuzzerInjectionPoint(9);