
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Float64Array(504);
FuzzerInjectionPoint(3);
    const v4 = v3[188];
FuzzerInjectionPoint(4);
    v3[10];
FuzzerInjectionPoint(5);
    function f6(a7) {
FuzzerInjectionPoint(6);
        a7.isPrototypeOf(v4);
FuzzerInjectionPoint(7);
        return 504;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);