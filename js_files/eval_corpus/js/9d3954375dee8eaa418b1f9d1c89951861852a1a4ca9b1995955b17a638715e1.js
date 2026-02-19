
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        a5 !== a5;
FuzzerInjectionPoint(4);
        const v13 = {

            m(a9, a10, a11) {
FuzzerInjectionPoint(6);
                [Float32Array,a9,a10,a3,a5];
FuzzerInjectionPoint(7);
                return this;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        return v13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
    f2();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();