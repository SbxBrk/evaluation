
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = v1.at();
FuzzerInjectionPoint(4);
    const v3 = !v1;
FuzzerInjectionPoint(5);
    v3 || v3;
FuzzerInjectionPoint(6);
    const v5 = v3 || v3;
FuzzerInjectionPoint(7);
    v5 && v5;
FuzzerInjectionPoint(8);
    return v2;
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