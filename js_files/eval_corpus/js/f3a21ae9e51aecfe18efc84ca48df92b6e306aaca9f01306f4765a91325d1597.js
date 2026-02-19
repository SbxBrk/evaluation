
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array();
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    a7.e = a7;
FuzzerInjectionPoint(4);
    const v14 = {

        [Set](a10, a11) {
FuzzerInjectionPoint(6);
        },

        f: a7,

        valueOf() {
FuzzerInjectionPoint(9);
            return a6;
FuzzerInjectionPoint(10);
        },

        d: 9,

        next() {
FuzzerInjectionPoint(13);
            return Set;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return a7;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f5(4, f5);
FuzzerInjectionPoint(19);
const v16 = f5(v4, v4);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(f5, v16);