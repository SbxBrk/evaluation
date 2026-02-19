
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1140;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    let v5 = 2;
FuzzerInjectionPoint(5);
    const v6 = v5 * v0;
FuzzerInjectionPoint(6);
    const v7 = --v5;
FuzzerInjectionPoint(7);
    a4 - v6;
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f2(v0, f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(v9, v0);
FuzzerInjectionPoint(14);