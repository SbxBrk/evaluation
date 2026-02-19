
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3528,128,268435441,-2,-14771,3,9,3,-8,1073741825];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    class C2 {

    }
FuzzerInjectionPoint(5);
    class C3 {

    }
FuzzerInjectionPoint(7);
    try { C3.apply(C2, v0); } catch (e) {}
FuzzerInjectionPoint(8);
    function f5(a6) {
FuzzerInjectionPoint(9);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C3 });
FuzzerInjectionPoint(10);
        return C3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return C3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();