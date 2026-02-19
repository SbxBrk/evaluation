
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v9 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(3);
    const v10 = Math.sign(v9);
FuzzerInjectionPoint(4);
    const v12 = -(v10 - v10);
FuzzerInjectionPoint(5);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    ("a").startsWith("1073741824", v12);
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = f3("1073741824", Int32Array, f3("1073741824", "1073741824", "1073741824"));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(v16, "a", "1073741824");
FuzzerInjectionPoint(13);