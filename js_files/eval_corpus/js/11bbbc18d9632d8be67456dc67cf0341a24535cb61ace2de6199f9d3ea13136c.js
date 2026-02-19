
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = 21323;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    function f4(a5, a6) {
FuzzerInjectionPoint(5);
        return v2 & !a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        return ([-559291.8639241392,5.0,-1000000.0]).reduceRight(f4, v2);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9();
FuzzerInjectionPoint(11);
    f9();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(13);
    return f9(v2, f0, f0);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);