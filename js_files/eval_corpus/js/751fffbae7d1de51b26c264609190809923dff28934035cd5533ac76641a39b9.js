
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    let v6 = v0 / v0;
FuzzerInjectionPoint(5);
    return v6--;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f2();
FuzzerInjectionPoint(8);
const v9 = f2(v8, v8, v0);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(f2, v9, v0);
FuzzerInjectionPoint(11);