
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F1(51897);
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    v4.a;
FuzzerInjectionPoint(8);
    new F1(6.730414432761006e+307);
FuzzerInjectionPoint(9);
    return a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6(F1, 51897, v4);
FuzzerInjectionPoint(12);
const v13 = f6(f6, f6, f6);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(v13, 51897, f6);
FuzzerInjectionPoint(15);