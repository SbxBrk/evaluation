
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-603623652];
FuzzerInjectionPoint(2);
const v2 = ("undefined").constructor;
FuzzerInjectionPoint(3);
const v3 = v2.fromCharCode(v0);
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    const v12 = {

        o(a9, a10) {
FuzzerInjectionPoint(7);
            a10 + a10;
FuzzerInjectionPoint(8);
            return f4;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v12.o(a6, v3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(v0, "undefined", v0);
FuzzerInjectionPoint(14);
f4("undefined", "undefined", v2);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();