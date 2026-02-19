
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -2147483649;
FuzzerInjectionPoint(3);
    const v7 = {

        e: v1,

        m(a5, a6) {
FuzzerInjectionPoint(6);
            [v1,,a6] = 512;
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        },

        [512]: 60676,

    };
FuzzerInjectionPoint(11);
    return v1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();