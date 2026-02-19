
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    Reflect.apply(Math.round, "o", Math, f1, 788075468n);
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f2();
FuzzerInjectionPoint(9);
const v12 = f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(f1, v12, v11);
FuzzerInjectionPoint(12);