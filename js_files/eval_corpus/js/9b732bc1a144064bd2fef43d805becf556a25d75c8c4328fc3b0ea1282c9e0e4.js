
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(7);
FuzzerInjectionPoint(3);
    v3[6];
FuzzerInjectionPoint(4);
    let v6 = -(-4294967295);
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    v6--;
FuzzerInjectionPoint(7);
    const v9 = v6 >>> v6;
FuzzerInjectionPoint(8);
    v9 | v9;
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