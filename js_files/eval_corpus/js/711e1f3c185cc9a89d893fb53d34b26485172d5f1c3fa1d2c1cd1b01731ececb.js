
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.fround(887817.6743419173);
FuzzerInjectionPoint(3);
    const v8 = {};
FuzzerInjectionPoint(4);
    v8.d = a4;
FuzzerInjectionPoint(5);
    v8.d = Uint16Array;
FuzzerInjectionPoint(6);
    const v9 = {};
FuzzerInjectionPoint(7);
    v9.d = Uint16Array;
FuzzerInjectionPoint(8);
    v9.d = v7;
FuzzerInjectionPoint(9);
    v9.g = a3;
FuzzerInjectionPoint(10);
    return 887817.6743419173;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v10, f1, Uint16Array);
FuzzerInjectionPoint(16);