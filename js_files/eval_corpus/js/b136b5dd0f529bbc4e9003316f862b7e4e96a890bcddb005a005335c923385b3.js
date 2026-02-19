
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4--;
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
        class C7 {

        }
FuzzerInjectionPoint(7);
        function f8() {
FuzzerInjectionPoint(8);
            const v10 = {

                get f() {
FuzzerInjectionPoint(10);
                    return f8;
FuzzerInjectionPoint(11);
                },

            };
FuzzerInjectionPoint(13);
            return f0;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        class C11 {

        }
FuzzerInjectionPoint(17);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(18);
            C11["p" + v12] = v12;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        Symbol.for(C7);
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return a1;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(25);
f0(v17, v17, v17);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(27);
f0();