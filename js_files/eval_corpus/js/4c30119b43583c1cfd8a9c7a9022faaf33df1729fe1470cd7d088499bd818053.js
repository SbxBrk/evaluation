
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        `e${0.01916964444945002}bigint${-2.220446049250313e-16}symbol`;
FuzzerInjectionPoint(4);
        return a6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = f4();
FuzzerInjectionPoint(7);
    const v12 = f4(v11, v11, f4);
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);