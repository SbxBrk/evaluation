
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [52223,-1762414576];
FuzzerInjectionPoint(2);
const v1 = [-10,-42034,9,-63102,-2147483647,-9007199254740991,-9007199254740992];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(5);
    const v5 = [,];
FuzzerInjectionPoint(6);
    Reflect.apply(v0.unshift, v1, v5);
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const t8 = f2();
FuzzerInjectionPoint(11);
t8();
FuzzerInjectionPoint(12);