
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return f5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = arguments.length;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
        return v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Array[103] = -1.7976931348623157e+308;
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1(v15, v15, -1.7976931348623157e+308));
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);