
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v2 in "2") {
FuzzerInjectionPoint(3);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        const v6 = new Uint8ClampedArray(128);
FuzzerInjectionPoint(6);
        function f7() {
FuzzerInjectionPoint(7);
            function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
                for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(9);
                    v6[11] = v13 / v13;
FuzzerInjectionPoint(10);
                    ("55855").repeat(v13);
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return a12;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f9();
FuzzerInjectionPoint(15);
            f9(f0, v2, f0);
FuzzerInjectionPoint(16);
            return f0;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        f7();
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return "2";
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);