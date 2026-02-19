
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v2(v2, v2); } catch (e) {}
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        4096 === (undefined % undefined);
FuzzerInjectionPoint(7);
        return 4096;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);