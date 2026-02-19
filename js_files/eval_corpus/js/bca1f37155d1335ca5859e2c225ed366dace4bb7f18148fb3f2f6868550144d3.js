
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i4 != i5;

        (() => {
FuzzerInjectionPoint(5);
            function f9(a10, a11, a12) {
FuzzerInjectionPoint(6);
                const v14 = new Uint8ClampedArray(a12);
FuzzerInjectionPoint(7);
                v14[461] = a12;
FuzzerInjectionPoint(8);
                return f9;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f9(f9, f9, f9);
FuzzerInjectionPoint(11);
            i4++;
FuzzerInjectionPoint(12);
        })()) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();