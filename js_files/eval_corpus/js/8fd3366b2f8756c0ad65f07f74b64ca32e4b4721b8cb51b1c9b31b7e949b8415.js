
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        i5 < i6;

        (() => {
FuzzerInjectionPoint(5);
            i5++;
FuzzerInjectionPoint(6);
            class C11 {

            }
FuzzerInjectionPoint(8);
        })()) {
FuzzerInjectionPoint(9);
        const v14 = new Uint8ClampedArray();
FuzzerInjectionPoint(10);
        v14[643] = v14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Uint8ClampedArray;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(Uint8ClampedArray);