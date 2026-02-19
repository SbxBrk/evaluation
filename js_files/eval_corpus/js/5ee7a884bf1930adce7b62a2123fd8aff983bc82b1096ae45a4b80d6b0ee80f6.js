
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v6 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v6(Set); } catch (e) {}
FuzzerInjectionPoint(7);
    a4.constructor();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2(C1);