
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        v2[v3];
FuzzerInjectionPoint(5);
        v2[128] -= v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return 128;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);