
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = ("pop").__proto__;
FuzzerInjectionPoint(3);
    v3.fontcolor(v3, f0, "pop", f0, "pop");
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0();
FuzzerInjectionPoint(7);
f0(f0);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v5);
FuzzerInjectionPoint(10);