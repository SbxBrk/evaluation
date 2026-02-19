
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(140);
FuzzerInjectionPoint(2);
const v3 = v2.indexOf();
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    a5 ?? a5;
FuzzerInjectionPoint(5);
    const v9 = a5 ?? a5;
FuzzerInjectionPoint(6);
    v9 ?? v9;
FuzzerInjectionPoint(7);
    a7 ?? a7;
FuzzerInjectionPoint(8);
    const v15 = {

        [a5](a13, a14) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(v3, v2, Uint16Array);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(v3, Uint16Array, Uint16Array);