
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = (1 + BigInt64Array).codePointAt();
FuzzerInjectionPoint(3);
    (v4 >>> v4) && (v4 == v4);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
const v9 = f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(9);
v9();
FuzzerInjectionPoint(10);