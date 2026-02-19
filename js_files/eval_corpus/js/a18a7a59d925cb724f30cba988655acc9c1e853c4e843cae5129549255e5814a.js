
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    -(a3 / a3);
FuzzerInjectionPoint(5);
    const v10 = new Array(v0);
FuzzerInjectionPoint(6);
    v10[103] = v0;
FuzzerInjectionPoint(7);
    return 103;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f2(v0);
FuzzerInjectionPoint(10);
const v12 = f2(v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v12, v0, v11);
FuzzerInjectionPoint(13);