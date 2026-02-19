
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i3 = 15, i4 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v5 = i4 % i4;
FuzzerInjectionPoint(5);
            i3 !== i3;
FuzzerInjectionPoint(6);
            let v9 = 160;
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                --v9;
FuzzerInjectionPoint(9);
                Date.prototype &= 14;
FuzzerInjectionPoint(10);
            } catch(e11) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return v5;
FuzzerInjectionPoint(13);
        })();

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return 15;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();