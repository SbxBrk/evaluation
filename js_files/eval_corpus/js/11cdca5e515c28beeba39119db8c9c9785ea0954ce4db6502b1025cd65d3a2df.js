
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v12 = {

        set a(a8) {
FuzzerInjectionPoint(4);
        },

        [a5](a10, a11) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f3(964618305, 3214);
FuzzerInjectionPoint(11);
f3(Uint32Array, 964618305, 964618305).constructor.seal(v13);
FuzzerInjectionPoint(12);
(964618305).toExponential(Uint32Array);