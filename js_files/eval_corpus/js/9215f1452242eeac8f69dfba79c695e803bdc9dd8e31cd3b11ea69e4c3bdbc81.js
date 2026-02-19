
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000.0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v5 = v0 + 1073741824;
FuzzerInjectionPoint(5);
    v5++;
FuzzerInjectionPoint(6);
    1073741824 + (v0 % v5);
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f2(f2);
FuzzerInjectionPoint(10);
f2(v0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v9);
FuzzerInjectionPoint(13);