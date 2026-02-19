
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
const v2 = v1.indexOf();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a4 !== a4;
FuzzerInjectionPoint(5);
    const v8 = a4 ?? a4;
FuzzerInjectionPoint(6);
    v8 - v8;
FuzzerInjectionPoint(7);
    const v10 = a4 ?? a4;
FuzzerInjectionPoint(8);
    v10 ?? v10;
FuzzerInjectionPoint(9);
    a6 ?? a6;
FuzzerInjectionPoint(10);
    const v16 = {

        [a4](a14, a15) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v16.c = v16;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(v2);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();