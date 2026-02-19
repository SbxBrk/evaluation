
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 793212917 - 793212917;
FuzzerInjectionPoint(2);
const v2 = [-1.7976931348623157e+308];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = -v1;
FuzzerInjectionPoint(5);
    const v11 = {

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(7);
            v2.splice(v4);
FuzzerInjectionPoint(8);
            return a7;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();