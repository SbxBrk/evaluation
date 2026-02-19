
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v6 = new Promise(f2);
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
function f9(a10, a11) {
FuzzerInjectionPoint(11);
    return f0();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f9();
FuzzerInjectionPoint(14);
const v14 = f9();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(16);
f9(v14, v13);
FuzzerInjectionPoint(17);