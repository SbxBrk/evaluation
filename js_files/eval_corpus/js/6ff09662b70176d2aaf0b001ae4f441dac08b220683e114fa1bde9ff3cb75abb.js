
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function F2(a4, a5) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v7 = C0.constructor;
FuzzerInjectionPoint(8);
    try { v7(undefined, undefined, this, C1); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F2();