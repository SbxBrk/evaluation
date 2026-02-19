
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return this.isNaN(Uint8Array);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f2(f0);
FuzzerInjectionPoint(6);
    const v7 = f2();
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);