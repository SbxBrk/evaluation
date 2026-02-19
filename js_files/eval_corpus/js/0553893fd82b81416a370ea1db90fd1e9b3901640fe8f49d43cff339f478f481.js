
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.10621942121589822;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2 / v2;
FuzzerInjectionPoint(5);
        if (v3 >= v0) {
FuzzerInjectionPoint(6);
            v0 = v3;
FuzzerInjectionPoint(7);
            const v6 = Array();
FuzzerInjectionPoint(8);
            class C7 {

                constructor(a9, a10) {
FuzzerInjectionPoint(10);
                    Object.defineProperty(v6, "b", { get: Array, set: Array });
FuzzerInjectionPoint(11);
                }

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
t16();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();