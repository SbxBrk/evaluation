
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 10830;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return v1 != undefined;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0.apply();
FuzzerInjectionPoint(14);