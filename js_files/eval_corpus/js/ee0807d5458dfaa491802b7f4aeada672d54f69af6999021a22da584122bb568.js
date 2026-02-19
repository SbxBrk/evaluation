
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = { maxByteLength: 450 };
FuzzerInjectionPoint(3);
    new SharedArrayBuffer(8, v7);
FuzzerInjectionPoint(4);
    v7.maxByteLength %= 0;
FuzzerInjectionPoint(5);
    return 0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, 0, f1());
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);