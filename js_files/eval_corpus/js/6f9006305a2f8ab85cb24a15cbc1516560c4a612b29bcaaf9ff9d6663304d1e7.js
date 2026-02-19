
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { [512]: a3 };
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    v5[512] = 512;
FuzzerInjectionPoint(6);
    const v6 = v5[512];
FuzzerInjectionPoint(7);
    return v6 ?? v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1();
FuzzerInjectionPoint(10);
const v9 = f1(v8, 512, f1);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(f1, v8, v9);
FuzzerInjectionPoint(13);