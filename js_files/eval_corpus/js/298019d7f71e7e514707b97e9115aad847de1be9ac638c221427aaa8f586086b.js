
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
const v2 = v1.indexOf(v1);
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a4 - a4;
FuzzerInjectionPoint(5);
    const v11 = {

        [a4](a9, a10) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.c = a4;
FuzzerInjectionPoint(10);
    v11.c = v11;
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(v2);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();