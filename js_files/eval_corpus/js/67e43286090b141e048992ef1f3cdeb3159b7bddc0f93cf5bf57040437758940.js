
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = new Int8Array(1354);
FuzzerInjectionPoint(3);
    v5[v5[921]] %= 256;
FuzzerInjectionPoint(4);
    return 1354;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(256);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);