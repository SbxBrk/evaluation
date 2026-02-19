
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a7 >> a7;
FuzzerInjectionPoint(7);
    const v10 = this.constructor;
FuzzerInjectionPoint(8);
    v10[10491] = v10;
FuzzerInjectionPoint(9);
    try { new v10(f0, f0, a5); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new F3(F3, F3, F3, F3);
FuzzerInjectionPoint(12);
new F3(f0, f0, v12, v12);
FuzzerInjectionPoint(13);