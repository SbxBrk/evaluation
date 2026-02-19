
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        return f6;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    try { a3.apply(f6, 3711); } catch (e) {}
FuzzerInjectionPoint(6);
    return WeakMap;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = f2(WeakMap);
FuzzerInjectionPoint(9);
const v9 = f2(WeakMap, v8, v8);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(f2, f2, v9);
FuzzerInjectionPoint(12);