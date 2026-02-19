
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        for (let [i7, i8] = (() => {
FuzzerInjectionPoint(4);
                let v5 = 10;
FuzzerInjectionPoint(5);
                v5--;
FuzzerInjectionPoint(6);
                return [-15, v5];
FuzzerInjectionPoint(7);
            })();

            14 < i8;

            ) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        for (let [i17, i18] = (() => {
FuzzerInjectionPoint(12);
                let v15 = 10;
FuzzerInjectionPoint(13);
                v15++;
FuzzerInjectionPoint(14);
                return [0, v15];
FuzzerInjectionPoint(15);
            })();

            i17;

            ) {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return a1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0);
FuzzerInjectionPoint(23);
const v24 = f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v24);