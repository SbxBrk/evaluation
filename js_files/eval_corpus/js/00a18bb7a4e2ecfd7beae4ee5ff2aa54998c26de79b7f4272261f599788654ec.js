
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        i5--, i5 < -1;

        (() => {
FuzzerInjectionPoint(5);
            i5++;
FuzzerInjectionPoint(6);
            class C12 {

            }
FuzzerInjectionPoint(8);
        })()) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1);
FuzzerInjectionPoint(13);
f1(f1);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();