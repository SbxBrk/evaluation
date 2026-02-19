
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = new Promise(f4);
FuzzerInjectionPoint(6);
    v8.finally("toString", f1);
FuzzerInjectionPoint(7);
    return Promise;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f1("toString", "toString");
FuzzerInjectionPoint(10);
const v11 = f1(v10, v10);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v11, v11);
FuzzerInjectionPoint(13);