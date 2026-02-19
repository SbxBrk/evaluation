
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        [a1](a5, a6) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        const v10 = { [-663532.7850352083]: f8 };
FuzzerInjectionPoint(8);
        const v13 = {

            3735770665: -663532.7850352083,

            ..."replace",

            [-663532.7850352083]: "replace",

            get a() {
FuzzerInjectionPoint(13);
                return a3;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        return v10;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f8();
FuzzerInjectionPoint(19);
    v7.undefined();
FuzzerInjectionPoint(20);
    return a1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();