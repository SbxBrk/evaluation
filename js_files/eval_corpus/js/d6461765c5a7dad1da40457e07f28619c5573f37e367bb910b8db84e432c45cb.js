
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        for (let i8 = 0, i9 = 10;

            i9;

            (() => {
FuzzerInjectionPoint(6);
                function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
                    const v17 = new Uint8ClampedArray();
FuzzerInjectionPoint(8);
                    v17[461] = a15;
FuzzerInjectionPoint(9);
                    return f12;
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                f12.e = f12;
FuzzerInjectionPoint(12);
                f12(f12, f12, f12);
FuzzerInjectionPoint(13);
                i8++;
FuzzerInjectionPoint(14);
            })()) {
FuzzerInjectionPoint(15);
            i9--;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return a5;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f4.length = f4;
FuzzerInjectionPoint(20);
    f4(f0);
FuzzerInjectionPoint(21);
    f4();
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0(f0, f0, f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();