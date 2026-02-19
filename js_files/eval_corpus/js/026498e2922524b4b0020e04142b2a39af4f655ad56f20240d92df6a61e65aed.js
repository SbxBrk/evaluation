
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ([4,-61572,9,1957989437,1073741824,128,-2])[3];
FuzzerInjectionPoint(3);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(4);
    return v6 * v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0, f0, v8);
FuzzerInjectionPoint(10);