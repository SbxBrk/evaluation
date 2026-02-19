
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i4 < i5;

        (() => {
FuzzerInjectionPoint(5);
            i4++;
FuzzerInjectionPoint(6);
            const v12 = new Uint8Array(512);
FuzzerInjectionPoint(7);
            function f13(a14, a15) {
FuzzerInjectionPoint(8);
                v12[16] = a14;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f13(f13);
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();