
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(60);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        v2[6] |= v4;
FuzzerInjectionPoint(5);
        class C5 {

        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return 60;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();