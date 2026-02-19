
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -324372176n === -324372176n;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v4 = { b: v2 };
FuzzerInjectionPoint(5);
        return -324372176n;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v7 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(14);
v7();
FuzzerInjectionPoint(15);