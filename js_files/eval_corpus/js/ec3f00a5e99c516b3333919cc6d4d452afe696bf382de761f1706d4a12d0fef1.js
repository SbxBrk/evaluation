
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(13);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(4);
            let v8 = 10;
FuzzerInjectionPoint(5);
            v8--;
FuzzerInjectionPoint(6);
            return [0, v8];
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            v2[i11] = i10;
FuzzerInjectionPoint(10);
            return i11 % i11;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(v2, f3, f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();