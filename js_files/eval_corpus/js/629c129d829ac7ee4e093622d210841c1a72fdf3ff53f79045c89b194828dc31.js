
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 512;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = { [v0]: a4 };
FuzzerInjectionPoint(5);
    eval();
FuzzerInjectionPoint(6);
    v6[512] = v0;
FuzzerInjectionPoint(7);
    const v9 = v6[512];
FuzzerInjectionPoint(8);
    return v9 ?? v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2, f2(v1, v1, v0), v1);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);