
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        `e${0.01916964444945002}bigint${-2.220446049250313e-16}symbol`;
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4();
FuzzerInjectionPoint(7);
    return f4();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
f0(v10, v10, f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);