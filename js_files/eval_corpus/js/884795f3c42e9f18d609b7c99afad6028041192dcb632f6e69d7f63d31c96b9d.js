
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        i5 < i6;

        (() => {
FuzzerInjectionPoint(5);
            const v11 = i5++ >= "x2Ik";
FuzzerInjectionPoint(6);
            class C12 {

            }
FuzzerInjectionPoint(8);
            v11 !== v11;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1("x2Ik");
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1("x2Ik");