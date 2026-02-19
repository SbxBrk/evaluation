
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            v5 & v5;
FuzzerInjectionPoint(5);
            let v7 = v5++;
FuzzerInjectionPoint(6);
            v7--;
FuzzerInjectionPoint(7);
            const v9 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(8);
            function f10() {
FuzzerInjectionPoint(9);
                v9[1];
FuzzerInjectionPoint(10);
                const v16 = {

                    m(a13, a14, a15) {
FuzzerInjectionPoint(12);
                        return f10;
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
                return v16;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f10();
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return f4;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f4();
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v19 = f0(f0, f0, f0);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(26);
f0(f0, v19, v19);