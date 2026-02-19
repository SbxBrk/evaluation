
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2098;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    const v3 = { maxByteLength: v0 };
FuzzerInjectionPoint(4);
    v0 <<= 9007199254740990;
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1);
FuzzerInjectionPoint(8);
const v6 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v6);
FuzzerInjectionPoint(11);