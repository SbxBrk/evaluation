
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-58981,39873];
FuzzerInjectionPoint(2);
let v1 = 2147483647;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = v1 / -4;
FuzzerInjectionPoint(5);
    ++v1;
FuzzerInjectionPoint(6);
    v0 & v7;
FuzzerInjectionPoint(7);
    const v10 = [-1000000.0];
FuzzerInjectionPoint(8);
    try { v10.map(a4); } catch (e) {}
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(f2, v1, v0);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);