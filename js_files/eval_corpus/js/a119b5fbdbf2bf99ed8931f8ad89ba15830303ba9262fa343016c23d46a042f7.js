
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(2);
v0[7] = v0;
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    v0[7];
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f1(f1, f1, f1);
FuzzerInjectionPoint(8);
f1(v0, v6, v6);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);