
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a5 ** a5;
FuzzerInjectionPoint(6);
    const v7 = this.constructor;
FuzzerInjectionPoint(7);
    try { new v7(C0, -1938273451n); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2(F2, F2);