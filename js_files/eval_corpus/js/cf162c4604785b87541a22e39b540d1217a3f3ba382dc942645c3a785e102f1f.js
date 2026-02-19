
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    Array(a4).push("268435439");
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(10, 10);
FuzzerInjectionPoint(6);
const v10 = f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2(f2, v10, "268435439");
FuzzerInjectionPoint(9);