
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v4 = ~Math.log2(Math);
FuzzerInjectionPoint(3);
    try { BigUint64Array.from(BigUint64Array, v4, BigUint64Array, f1); } catch (e) {}
FuzzerInjectionPoint(4);
    let v7 = 0;
FuzzerInjectionPoint(5);
    do {
FuzzerInjectionPoint(6);
        v4 += 127;
FuzzerInjectionPoint(7);
        function f8() {
FuzzerInjectionPoint(8);
            return f8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f8();
FuzzerInjectionPoint(11);
        v7++;
FuzzerInjectionPoint(12);
    } while ((() => {
FuzzerInjectionPoint(13);
            let v12 = 1.821795989686298e+307;
FuzzerInjectionPoint(14);
            class C13 {

                static {
FuzzerInjectionPoint(16);
                    --v12;
FuzzerInjectionPoint(17);
                }

            }
FuzzerInjectionPoint(19);
            return v7 < 1;
FuzzerInjectionPoint(20);
        })())
FuzzerInjectionPoint(21);
    return 127;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();