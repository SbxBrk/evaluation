
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 1.6630214264225822e+308 === 1.6630214264225822e+308;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    -v1;
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f2();
FuzzerInjectionPoint(7);
f2(v1, 1.6630214264225822e+308);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(1.6630214264225822e+308, v6);
FuzzerInjectionPoint(10);