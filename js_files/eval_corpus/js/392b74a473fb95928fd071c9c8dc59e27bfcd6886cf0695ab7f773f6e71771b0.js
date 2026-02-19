
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        v3[v4] / 960;
FuzzerInjectionPoint(5);
        v3[128] -= v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);