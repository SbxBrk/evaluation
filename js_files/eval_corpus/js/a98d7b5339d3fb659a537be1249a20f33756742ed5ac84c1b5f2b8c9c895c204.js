
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    c = Uint16Array - a2;
FuzzerInjectionPoint(3);
    const v5 = c++;
FuzzerInjectionPoint(4);
    c--;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f1(f1(Uint16Array));
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v8);
FuzzerInjectionPoint(10);