
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    eval(a2);
FuzzerInjectionPoint(3);
    const v8 = 103 - 103;
FuzzerInjectionPoint(4);
    const v9 = new Array(v8);
FuzzerInjectionPoint(5);
    v9[103] = v8;
FuzzerInjectionPoint(6);
    v9[103] = -0.0;
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
f0(v11, v11, f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);