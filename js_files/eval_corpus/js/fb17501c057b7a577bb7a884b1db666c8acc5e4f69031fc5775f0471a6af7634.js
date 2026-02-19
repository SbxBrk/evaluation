
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array();
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = v3[7];
FuzzerInjectionPoint(5);
    g = v5;
FuzzerInjectionPoint(6);
    switch (v5) {

        case v5:
FuzzerInjectionPoint(8);
            break;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();