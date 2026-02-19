
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    c = Uint16Array - a2;
FuzzerInjectionPoint(3);
    c--;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1);
FuzzerInjectionPoint(6);
const v7 = f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v7);
FuzzerInjectionPoint(9);