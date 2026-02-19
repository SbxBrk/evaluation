
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v2(F0); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 extends F0 {

}
FuzzerInjectionPoint(8);
class C5 extends C4 {

}
FuzzerInjectionPoint(10);
const v6 = new C5();
FuzzerInjectionPoint(11);
const t10 = v6.constructor;
FuzzerInjectionPoint(12);
new t10();