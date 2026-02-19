
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = (4294967296).toPrecision();
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        v1[v3];
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v8 = {

            get c() {
FuzzerInjectionPoint(11);
                return f6;
FuzzerInjectionPoint(12);
            },

        };
FuzzerInjectionPoint(14);
        const v9 = [-1000.0,-1e-15,4.726110559714524,415.4558397307276,-3.5592627167190043e+307];
FuzzerInjectionPoint(15);
        class C10 {

            p(a12, a13) {
FuzzerInjectionPoint(17);
                function f14(a15, a16) {
FuzzerInjectionPoint(18);
                    Object.defineProperty(v9, 3505, { enumerable: true, value: a15 });
FuzzerInjectionPoint(19);
                    return C10;
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
            }

        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();