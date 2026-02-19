
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = {};
FuzzerInjectionPoint(4);
        `bigint${v8}-2${v8}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(f0, f4(), f0);
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);