
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v12 = {

        get f() {
FuzzerInjectionPoint(4);
            for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
                const v5 = /W/dsgi;
FuzzerInjectionPoint(6);
                function f6(a7, a8) {
FuzzerInjectionPoint(7);
                    a7.flags.charCodeAt(v5);
FuzzerInjectionPoint(8);
                    return this;
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
                f6(v5);
FuzzerInjectionPoint(11);
                %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return a2;
FuzzerInjectionPoint(14);
        },

        ...a1,

    };
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0());