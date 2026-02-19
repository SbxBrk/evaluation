
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array, Int16Array, Int16Array);
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    v1[v1] = v1.length;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(Int16Array);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);