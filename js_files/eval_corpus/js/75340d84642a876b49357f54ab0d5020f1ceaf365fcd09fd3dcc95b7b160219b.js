
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = [];
FuzzerInjectionPoint(3);
    Reflect.apply(Date.now, Date, v4);
FuzzerInjectionPoint(4);
    return Date;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0);
FuzzerInjectionPoint(7);
const v8 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v8);
FuzzerInjectionPoint(10);