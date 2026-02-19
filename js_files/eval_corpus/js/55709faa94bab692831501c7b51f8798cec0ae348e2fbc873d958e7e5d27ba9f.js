
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 in v0) {
FuzzerInjectionPoint(4);
        Array[v3];
FuzzerInjectionPoint(5);
        class C5 {

        }
FuzzerInjectionPoint(7);
        class C6 {

            constructor(a8, a9, a10) {
FuzzerInjectionPoint(9);
                const v11 = { f: C5 };
FuzzerInjectionPoint(10);
            }

        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();