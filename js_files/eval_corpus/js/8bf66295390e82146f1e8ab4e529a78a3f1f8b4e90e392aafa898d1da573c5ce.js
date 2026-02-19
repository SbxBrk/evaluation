
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        i5 < i6;

        (() => {
FuzzerInjectionPoint(5);
            i5 % i5;
FuzzerInjectionPoint(6);
            class C11 {

            }
FuzzerInjectionPoint(8);
        })()) {
FuzzerInjectionPoint(9);
        i5++;
FuzzerInjectionPoint(10);
        const v15 = new Uint8ClampedArray();
FuzzerInjectionPoint(11);
        v15[643] = v15;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(Uint8ClampedArray);