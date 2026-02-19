
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        const v7 = {};
FuzzerInjectionPoint(5);
        const v8 = v7.constructor;
FuzzerInjectionPoint(6);
        v8.getOwnPropertyDescriptors(v6);
FuzzerInjectionPoint(7);
        v8.getPrototypeOf(v7);
FuzzerInjectionPoint(8);
        return v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f0();
FuzzerInjectionPoint(15);
f0(v12, v12, v12);
FuzzerInjectionPoint(16);