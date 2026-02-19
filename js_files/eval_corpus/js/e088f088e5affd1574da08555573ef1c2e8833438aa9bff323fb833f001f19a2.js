
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function F3(a5, a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    try { new a5(); } catch (e) {}
FuzzerInjectionPoint(7);
    C1.__proto__ = v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3();
FuzzerInjectionPoint(10);
new F3(C1);