
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        const v7 = v6 >>> v6;
FuzzerInjectionPoint(7);
        f0();
FuzzerInjectionPoint(8);
        v7 != v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);