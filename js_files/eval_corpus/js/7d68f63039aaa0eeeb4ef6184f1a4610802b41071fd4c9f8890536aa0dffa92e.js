
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v7 = ["p" + v4];
FuzzerInjectionPoint(4);
        ("p").charCodeAt;
FuzzerInjectionPoint(5);
        const v9 = v7;
FuzzerInjectionPoint(6);
        Math.expm1(Math);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v13 = f0(f0, v12, v12);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v12, f0, v13);
FuzzerInjectionPoint(14);