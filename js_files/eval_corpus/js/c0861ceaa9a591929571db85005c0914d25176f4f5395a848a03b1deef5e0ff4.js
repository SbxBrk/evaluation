
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        for (let i5 = 0, i6 = 10;

            (() => {
FuzzerInjectionPoint(5);
                i6 << i6;
FuzzerInjectionPoint(6);
                const v8 = i5 !== i5;
FuzzerInjectionPoint(7);
                v8 && v8;
FuzzerInjectionPoint(8);
                return i5;
FuzzerInjectionPoint(9);
            })();

            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2();
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    const v16 = constructor.bind;
FuzzerInjectionPoint(16);
    try { v16(f0, v16, f0, f0, constructor); } catch (e) {}
FuzzerInjectionPoint(17);
    return constructor;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();