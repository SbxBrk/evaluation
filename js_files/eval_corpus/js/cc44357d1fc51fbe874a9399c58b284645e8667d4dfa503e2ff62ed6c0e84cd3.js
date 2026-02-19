
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v2(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v5 = { c: Infinity };
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
        a9.c;
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f7(-2.0, v5);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0();
FuzzerInjectionPoint(13);
class C15 extends F0 {

}
FuzzerInjectionPoint(15);
new C15();