
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
            let v4 = 10;
FuzzerInjectionPoint(5);
            v4--;
FuzzerInjectionPoint(6);
            return [0, v4];
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            v1[1229] -= i7;
FuzzerInjectionPoint(10);
            return i6;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return Uint16Array;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();