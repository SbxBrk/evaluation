
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Math.floor(935.5479202883616);
FuzzerInjectionPoint(3);
    v6 + v6;
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f1(f1, f1, 935.5479202883616);
FuzzerInjectionPoint(7);
f1(f1, 935.5479202883616, f1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(935.5479202883616, v8, f1);
FuzzerInjectionPoint(10);