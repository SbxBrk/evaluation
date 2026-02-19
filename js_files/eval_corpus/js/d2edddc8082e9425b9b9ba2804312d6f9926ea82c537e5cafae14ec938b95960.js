
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v8 = Math.atan(Math.sign(a4 ^ Int32Array));
FuzzerInjectionPoint(3);
    v8++;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f1(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(7);
f1(v10, v10, v10);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(f1, f1, f1);
FuzzerInjectionPoint(10);