
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        [255](a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    v5[255].bind();
FuzzerInjectionPoint(7);
    return 255;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f1(255);
FuzzerInjectionPoint(10);
f1(v8);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v8);