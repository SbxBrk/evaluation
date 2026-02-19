
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    let v8 = 0;
FuzzerInjectionPoint(6);
    do {
FuzzerInjectionPoint(7);
        try { a6(); } catch (e) {}
FuzzerInjectionPoint(8);
        v8++;
FuzzerInjectionPoint(9);
    } while (v8 < 0)
FuzzerInjectionPoint(10);
    Array().find(f4);
FuzzerInjectionPoint(11);
    const v17 = Array();
FuzzerInjectionPoint(12);
    v17[103] = 1000000000.0;
FuzzerInjectionPoint(13);
    v17[103] = -0.0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4(f1, f4);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);