
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8) {
FuzzerInjectionPoint(2);
    a8 ?? a8;
FuzzerInjectionPoint(3);
    for (let i13 = (() => {
FuzzerInjectionPoint(4);
            class C12 {

            }
FuzzerInjectionPoint(6);
            return 0;
FuzzerInjectionPoint(7);
        })();

        i13 < 4;

        i13++) {
FuzzerInjectionPoint(10);
        const v19 = [a8];
FuzzerInjectionPoint(11);
        [v19,f6,v19];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();