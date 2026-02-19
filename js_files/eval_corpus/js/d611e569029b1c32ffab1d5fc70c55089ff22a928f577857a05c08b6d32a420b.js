
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f9() {
FuzzerInjectionPoint(6);
        return Uint8ClampedArray;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f9();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);