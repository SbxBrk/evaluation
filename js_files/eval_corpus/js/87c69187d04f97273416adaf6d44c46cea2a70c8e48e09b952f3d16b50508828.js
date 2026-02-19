
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = Math.floor(935.5479202883616);
FuzzerInjectionPoint(3);
    t1[1073741824] = 5;
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f1(f1, 935.5479202883616, 935.5479202883616);
FuzzerInjectionPoint(7);
const v9 = f1(935.5479202883616, v8, f1);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(935.5479202883616, v8, v9);
FuzzerInjectionPoint(10);