
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2] != a1;
FuzzerInjectionPoint(3);
    v3 & v3;
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0();
FuzzerInjectionPoint(7);
f0(v5);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v5);
FuzzerInjectionPoint(10);