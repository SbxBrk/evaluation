
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v6 = {

            set b(a5) {
FuzzerInjectionPoint(5);
                super[a5] = this;
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        v6.b = v6;
FuzzerInjectionPoint(9);
        return -4294967295;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();