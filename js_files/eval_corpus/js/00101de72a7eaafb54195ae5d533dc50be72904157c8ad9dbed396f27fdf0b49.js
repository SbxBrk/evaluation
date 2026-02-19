
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["boolean","boolean","boolean"];
FuzzerInjectionPoint(2);
async function f2(a3, a4) {
FuzzerInjectionPoint(3);
    a4[2];
FuzzerInjectionPoint(4);
    await {};
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2("boolean", v1);
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
gc();
FuzzerInjectionPoint(11);