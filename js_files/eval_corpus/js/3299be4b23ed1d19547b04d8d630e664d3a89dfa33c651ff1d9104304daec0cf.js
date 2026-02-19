
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = Array(103);
FuzzerInjectionPoint(3);
    v4[103] = -0.0;
FuzzerInjectionPoint(4);
    const v6 = v4[7];
FuzzerInjectionPoint(5);
    g = v6;
FuzzerInjectionPoint(6);
    try { g(); } catch (e) {}
FuzzerInjectionPoint(7);
    switch (-4.0) {

        case v6:
FuzzerInjectionPoint(9);
            break;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return -4.0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();