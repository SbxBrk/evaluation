
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        const v7 = {

            set b(a6) {
FuzzerInjectionPoint(7);
                super[a6] = this;
FuzzerInjectionPoint(8);
                Uint8ClampedArray.c = a4;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return f3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f3();
FuzzerInjectionPoint(14);
    return C0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();