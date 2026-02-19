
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
            function f5(a6, a7) {
FuzzerInjectionPoint(8);
                this.trace(a7, f5);
FuzzerInjectionPoint(9);
                return this;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            const v11 = Array();
FuzzerInjectionPoint(12);
            class C12 {

                constructor(a14, a15) {
FuzzerInjectionPoint(14);
                    Object.defineProperty(v11, "b", { get: Array, set: Array });
FuzzerInjectionPoint(15);
                }

            }
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = f1();
FuzzerInjectionPoint(22);
t20();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();