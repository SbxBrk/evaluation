
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        this.valueOf = a3;
FuzzerInjectionPoint(5);
        delete this.valueOf;
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2(this);
FuzzerInjectionPoint(9);
    f2(F0);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2(f2);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);