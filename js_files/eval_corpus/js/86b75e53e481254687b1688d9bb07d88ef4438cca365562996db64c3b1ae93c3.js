
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float64Array = 912607071;
FuzzerInjectionPoint(2);
let v2 = 1236;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v2 |= Float64Array;
FuzzerInjectionPoint(7);
    try { a5(); } catch (e) {}
FuzzerInjectionPoint(8);
    return Float64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f3(Float64Array, f3);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3(Float64Array, Float64Array, v8);
FuzzerInjectionPoint(13);