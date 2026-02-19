
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    (1 + BigInt64Array).codePointAt(-1.0);
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1();
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(8);
v6();
FuzzerInjectionPoint(9);