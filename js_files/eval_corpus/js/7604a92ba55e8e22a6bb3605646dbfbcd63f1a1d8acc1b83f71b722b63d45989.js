
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = NaN;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        if (v2 >= v0) {
FuzzerInjectionPoint(5);
            v0 = v2;
FuzzerInjectionPoint(6);
            class C4 {

                constructor(a6, a7) {
FuzzerInjectionPoint(8);
                    eval(a6);
FuzzerInjectionPoint(9);
                }

            }
FuzzerInjectionPoint(11);
            class C10 {

            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f1();
FuzzerInjectionPoint(18);
const v12 = t16();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
v12();