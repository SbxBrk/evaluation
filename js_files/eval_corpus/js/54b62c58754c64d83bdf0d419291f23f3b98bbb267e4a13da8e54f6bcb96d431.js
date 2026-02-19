
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v4 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(6);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(7);
    v6.setInt16(DataView, f0, f0);
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);