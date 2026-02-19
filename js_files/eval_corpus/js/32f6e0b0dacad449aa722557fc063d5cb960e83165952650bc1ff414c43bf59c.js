
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v6 = {

        f: a3,

        [-4294967295](a5) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    v6[65536] = v6;
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(127);
FuzzerInjectionPoint(11);
f2(-4294967295);