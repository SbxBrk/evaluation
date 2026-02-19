
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [2.220446049250313e-16,0.11092728968980459,-2.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v8 = {

        [a2](a6, a7) {
FuzzerInjectionPoint(5);
        },

        b: v0,

    };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
v0--;
FuzzerInjectionPoint(11);
const v11 = f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v11, v0, v11);