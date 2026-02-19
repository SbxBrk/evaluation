
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775808,-9,-904547851];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v6 = v5 / -1;
FuzzerInjectionPoint(5);
        const v8 = {

            valueOf() {
FuzzerInjectionPoint(7);
                return v6;
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = [f2];
FuzzerInjectionPoint(14);
Reflect.apply(v0.find, Array, v10);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();