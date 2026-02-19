
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v3[68] = v3;
FuzzerInjectionPoint(4);
    const v4 = { __proto__: v3 };
FuzzerInjectionPoint(5);
    v3.pop();
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(9);
const v7 = f0(f0, f0);
FuzzerInjectionPoint(10);
const v8 = f0(f0, v6);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v8, v7);
FuzzerInjectionPoint(13);