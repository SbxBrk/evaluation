
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = NaN;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2 / v2;
FuzzerInjectionPoint(5);
        const v4 = v3 >= v0;
FuzzerInjectionPoint(6);
        if (v4) {
FuzzerInjectionPoint(7);
            v0 = v3;
FuzzerInjectionPoint(8);
            function f5(a6, a7) {
FuzzerInjectionPoint(9);
                return v4;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            class C8 {

                constructor(a10, a11) {
FuzzerInjectionPoint(13);
                    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
                }

            }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const t19 = f1();
FuzzerInjectionPoint(21);
const v13 = t19();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(23);
v13();