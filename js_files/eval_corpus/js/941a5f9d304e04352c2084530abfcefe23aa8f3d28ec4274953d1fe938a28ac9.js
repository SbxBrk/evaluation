
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = a6;
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        this.console.trace(this, a6, a6);
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f7(a6);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F2(1000, 1336361447, 1336361447);
FuzzerInjectionPoint(11);