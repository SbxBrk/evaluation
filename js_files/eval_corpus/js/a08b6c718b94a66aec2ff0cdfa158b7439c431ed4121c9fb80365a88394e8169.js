
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    let {...v6} = v1;
FuzzerInjectionPoint(4);
    v1.d = a5;
FuzzerInjectionPoint(5);
    v6.c = a3;
FuzzerInjectionPoint(6);
    v6.c;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f2(f2(Float64Array), v1, v1);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(v9, Float64Array, v1);
FuzzerInjectionPoint(12);