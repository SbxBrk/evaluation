
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v4(Map); } catch (e) {}
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
        a3 == this;
FuzzerInjectionPoint(7);
        return a9;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6(a3, F1, a3, this);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F1(Map);
FuzzerInjectionPoint(12);