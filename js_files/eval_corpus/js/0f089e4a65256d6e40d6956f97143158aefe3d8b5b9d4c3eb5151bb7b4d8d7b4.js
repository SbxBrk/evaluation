
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        let v4;
FuzzerInjectionPoint(4);
        try { v4 = this.isFinite(-4543n); } catch (e) {}
FuzzerInjectionPoint(5);
        return v4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);