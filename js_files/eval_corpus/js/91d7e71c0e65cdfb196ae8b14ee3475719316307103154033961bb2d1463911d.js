
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this?.constructor;
FuzzerInjectionPoint(4);
    try { new v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    this.__proto__ = -834326045;
FuzzerInjectionPoint(6);
    this.d = -834326045;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
new F0();
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);