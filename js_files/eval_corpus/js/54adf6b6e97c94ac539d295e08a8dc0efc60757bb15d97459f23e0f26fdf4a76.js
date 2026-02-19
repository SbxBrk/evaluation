
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    a2 + a2;
FuzzerInjectionPoint(3);
    ("p").link(11n);
FuzzerInjectionPoint(4);
    for (let i8 = 0, i9 = 10;

        i8;

        (() => {
FuzzerInjectionPoint(7);
            class C12 {

            }
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v16 = f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v16);