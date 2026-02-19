
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -324372176n === -324372176n;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        ({}).isPrototypeOf(v2);
FuzzerInjectionPoint(5);
        return -324372176n;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v8 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(13);
v8();
FuzzerInjectionPoint(14);