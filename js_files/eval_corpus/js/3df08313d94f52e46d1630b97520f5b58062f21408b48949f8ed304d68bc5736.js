
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        (-4294967295).trunc(f0, f0);
FuzzerInjectionPoint(4);
    } catch(e3) {
FuzzerInjectionPoint(5);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
            for (let i10 = 0, i11 = 4294967296;

                (() => {
FuzzerInjectionPoint(8);
                    let v12 = i11 % i11;
FuzzerInjectionPoint(9);
                    v12--;
FuzzerInjectionPoint(10);
                    return i10;
FuzzerInjectionPoint(11);
                })();

                ) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f4(f4(), e3, -4294967295);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return -4294967295;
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