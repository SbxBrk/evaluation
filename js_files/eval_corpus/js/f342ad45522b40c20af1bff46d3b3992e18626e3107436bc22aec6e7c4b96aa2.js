
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ({}).hasOwnProperty();
FuzzerInjectionPoint(3);
    const t2 = (13n).constructor;
FuzzerInjectionPoint(4);
    return t2(v5);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0();
FuzzerInjectionPoint(7);
f0(v9, f0, v9);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);