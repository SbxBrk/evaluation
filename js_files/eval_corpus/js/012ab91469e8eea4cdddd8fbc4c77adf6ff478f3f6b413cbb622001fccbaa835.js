
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C2 {

}
FuzzerInjectionPoint(7);
class C3 {

}
FuzzerInjectionPoint(9);
function F4(a6, a7) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(12);
    const v11 = C2.constructor;
FuzzerInjectionPoint(13);
    try { v11(undefined, undefined, this, C3); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F4(f1, F4);