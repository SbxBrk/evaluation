
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(128);
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    v3[3] &&= 10000;
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4(v3, f4, Int16Array);
FuzzerInjectionPoint(7);
f4();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);