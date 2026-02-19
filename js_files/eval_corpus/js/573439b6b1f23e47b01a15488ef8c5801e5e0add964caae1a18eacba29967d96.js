
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
for (let v2 = 0; v2 < 25; v2++) {
FuzzerInjectionPoint(3);
    v1["p" + v2] = v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    for (const v7 of v1) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = [v1,v1];
FuzzerInjectionPoint(9);
    [v8,v8];
FuzzerInjectionPoint(10);
    return Map;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);