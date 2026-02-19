
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v3(); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = new F0();
FuzzerInjectionPoint(7);
class C6 extends F0 {

    a = v5;

}
FuzzerInjectionPoint(10);
const v7 = new C6();
FuzzerInjectionPoint(11);
v7.h = v7;