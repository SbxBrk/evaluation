
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return [f0];
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0();
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    for (let i7 = 0, i8 = 10;

        (() => {
FuzzerInjectionPoint(8);
            const v9 = i7 < i8;
FuzzerInjectionPoint(9);
            v9 || v9;
FuzzerInjectionPoint(10);
            return v9;
FuzzerInjectionPoint(11);
        })();

        i7++) {
FuzzerInjectionPoint(13);
        v2[121] = v2;
FuzzerInjectionPoint(14);
        for (let [i19, i20] = (() => {
FuzzerInjectionPoint(15);
                class C17 {

                }
FuzzerInjectionPoint(17);
                return [0, 10];
FuzzerInjectionPoint(18);
            })();

            i19;

            ) {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return v2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v25 = f3();
FuzzerInjectionPoint(26);
f3();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(28);
f3(v25);