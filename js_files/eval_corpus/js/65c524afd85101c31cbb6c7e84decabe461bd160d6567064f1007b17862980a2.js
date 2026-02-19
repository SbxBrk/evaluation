
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(45);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    v2[16] = a5;
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f3(f3, Int16Array);
FuzzerInjectionPoint(7);
f3(v6, v6);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(45, v2);
FuzzerInjectionPoint(10);