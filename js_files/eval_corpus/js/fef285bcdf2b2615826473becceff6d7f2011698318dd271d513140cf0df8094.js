
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v7 = {

        3947: a4,

        [1467691842n]: a4,

        68: a5,

        256: -65536n,

        [a4]: "exec",

    };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(1467691842n);
FuzzerInjectionPoint(11);
f3(-65536n, f3(-65536n), -65536n);