
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    function f2(a3) {
FuzzerInjectionPoint(6);
        let v6;
FuzzerInjectionPoint(7);
        try { v6 = F0["setMonth"](); } catch (e) {}
FuzzerInjectionPoint(8);
        this.a = v6;
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);