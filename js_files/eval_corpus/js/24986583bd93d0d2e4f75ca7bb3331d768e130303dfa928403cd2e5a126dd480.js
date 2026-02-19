
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Array();
FuzzerInjectionPoint(3);
    v4[103] = -0.0;
FuzzerInjectionPoint(4);
    const v6 = v4[7];
FuzzerInjectionPoint(5);
    g = v6;
FuzzerInjectionPoint(6);
    switch (-4.0) {

        case v6:
FuzzerInjectionPoint(8);
            break;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();