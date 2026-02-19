
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Math.asin(Math);
FuzzerInjectionPoint(3);
    const v7 = (3916)[185];
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
        return a10;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = a4 ?? v7;
FuzzerInjectionPoint(8);
    return v12 ?? v12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v14 = f1();
FuzzerInjectionPoint(11);
const v15 = f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1, v14, v15);
FuzzerInjectionPoint(14);