
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        v1 != a4;
FuzzerInjectionPoint(5);
        const v8 = {

            set b(a7) {
FuzzerInjectionPoint(7);
                Uint8ClampedArray.c = a4;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        return f2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3();
FuzzerInjectionPoint(13);
    return f3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();