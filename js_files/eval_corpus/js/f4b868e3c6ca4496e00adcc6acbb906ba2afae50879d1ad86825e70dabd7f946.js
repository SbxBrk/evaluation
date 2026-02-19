
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = new Array(Int16Array);
FuzzerInjectionPoint(3);
    class C8 {

    }
FuzzerInjectionPoint(5);
    v7[103] = 3;
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f2();
FuzzerInjectionPoint(9);
const v10 = f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(v9, 3, v10);