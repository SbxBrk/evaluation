
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10; i5 < i6; i6--) {
FuzzerInjectionPoint(3);
        if (i6 < i6) {
FuzzerInjectionPoint(4);
            (3279)[3];
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(f1);
FuzzerInjectionPoint(10);
f1(3279);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);