
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;
FuzzerInjectionPoint(2);
let v1 = -1000000.0;
FuzzerInjectionPoint(3);
v1++;
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    v0++;
FuzzerInjectionPoint(6);
    const v7 = v1 + v0;
FuzzerInjectionPoint(7);
    return (v1 % 1073741824) + v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f3(f3(v0));
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v11);
FuzzerInjectionPoint(12);