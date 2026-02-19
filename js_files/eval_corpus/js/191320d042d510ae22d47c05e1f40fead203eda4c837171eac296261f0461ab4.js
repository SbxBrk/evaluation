
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        ("pop").__proto__.length;
FuzzerInjectionPoint(6);
        return F0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    try { new v4(F0); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C11 extends F0 {

}
FuzzerInjectionPoint(13);
new C11();