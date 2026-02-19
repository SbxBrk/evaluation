
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakRef(Object);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7) {
FuzzerInjectionPoint(6);
    class C8 {

    }
FuzzerInjectionPoint(8);
    const v9 = new C8(f3, f3, f3, v2);
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6(f6);
FuzzerInjectionPoint(12);
const v11 = f6(f3);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(v11);