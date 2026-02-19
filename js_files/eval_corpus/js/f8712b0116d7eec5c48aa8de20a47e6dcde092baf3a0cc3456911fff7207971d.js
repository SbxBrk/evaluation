
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775808,-9,-904547851];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        v5++;
FuzzerInjectionPoint(5);
        const v7 = v5 / -1;
FuzzerInjectionPoint(6);
        const v9 = {

            valueOf() {
FuzzerInjectionPoint(8);
                return v7;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return -1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = [f2];
FuzzerInjectionPoint(15);
Reflect.apply(v0.find, Array, v11);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();