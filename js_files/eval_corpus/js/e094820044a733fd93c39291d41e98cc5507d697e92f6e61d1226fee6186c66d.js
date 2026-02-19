
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(2);
v1[79] = 1;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    v1[7];
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(1, v1, v7);
FuzzerInjectionPoint(11);