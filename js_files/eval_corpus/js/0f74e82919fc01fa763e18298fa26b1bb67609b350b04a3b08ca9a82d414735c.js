
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        ({}).constructor.create(BigInt64Array);
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(a2);
FuzzerInjectionPoint(7);
    f4(a2);
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
f0(f0, v12, v12);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);