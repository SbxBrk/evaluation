
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
F0[v4] = f2;
FuzzerInjectionPoint(9);
function F5(a7) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    try { this.propertyIsEnumerable(F0); } catch (e) {}
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F5(v4);
FuzzerInjectionPoint(14);