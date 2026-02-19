
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let i7 = 0, i8 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v10 = (i8 % i8) / 4294967297;
FuzzerInjectionPoint(5);
            function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return v10;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return 4294967297;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v21 = f1(f1, f1, 4294967297);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v21, 4294967297, f1);