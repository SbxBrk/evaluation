
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 4n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    c = Uint16Array - a6;
FuzzerInjectionPoint(7);
    -c;
FuzzerInjectionPoint(8);
    return c;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f5(f5(Uint16Array));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(v11);
FuzzerInjectionPoint(13);