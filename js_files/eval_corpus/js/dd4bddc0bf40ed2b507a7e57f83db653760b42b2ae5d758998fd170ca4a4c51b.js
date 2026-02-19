
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array(Array);
FuzzerInjectionPoint(3);
    const v6 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(4);
    function f7(a8, a9) {
FuzzerInjectionPoint(5);
        a8.at();
FuzzerInjectionPoint(6);
        a8[1] = a8;
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7(v5);
FuzzerInjectionPoint(10);
    f7(v6);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);