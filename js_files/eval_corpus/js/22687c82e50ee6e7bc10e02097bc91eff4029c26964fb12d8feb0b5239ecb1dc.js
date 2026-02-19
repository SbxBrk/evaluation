
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C6 {

        static [512] = 16;

    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(512, 512, f1);
FuzzerInjectionPoint(7);
const v8 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    return f9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f9.constructor;
FuzzerInjectionPoint(13);
t11();
FuzzerInjectionPoint(14);
f1(v8, 512, 512);