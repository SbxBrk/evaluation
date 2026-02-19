
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Symbol.e = -256n;
FuzzerInjectionPoint(3);
    Symbol.iterator = Symbol;
FuzzerInjectionPoint(4);
    const v6 = Symbol.e;
FuzzerInjectionPoint(5);
    return v6 == v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f1(-256n, -256n, -256n);
FuzzerInjectionPoint(8);
f1(v8, f1, v8);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);