
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = new Array();
FuzzerInjectionPoint(3);
    v7.push(Int8Array);
FuzzerInjectionPoint(4);
    v7[103] = -0.0;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f1(f1, Int8Array, Int8Array);
FuzzerInjectionPoint(8);
f1(f1, f1, Int8Array);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v10, v10, v10);
FuzzerInjectionPoint(11);