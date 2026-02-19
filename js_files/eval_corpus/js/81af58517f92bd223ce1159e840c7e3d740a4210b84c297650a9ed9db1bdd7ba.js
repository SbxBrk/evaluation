
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v5 = Infinity >>> Infinity;
FuzzerInjectionPoint(4);
        Math.abs(Infinity);
FuzzerInjectionPoint(5);
        return v5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(8);
    return f2();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);