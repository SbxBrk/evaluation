
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(3);
    let v2 = -1199707794;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
        return f4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(v1, v2);
FuzzerInjectionPoint(9);
    return f0;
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