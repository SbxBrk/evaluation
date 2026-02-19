
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(4);
            let v8 = 10;
FuzzerInjectionPoint(5);
            v8--;
FuzzerInjectionPoint(6);
            return [-12, v8];
FuzzerInjectionPoint(7);
        })();

        i11;

        i10--, i10++, i11--) {
FuzzerInjectionPoint(10);
        v7[622] %= i10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return -12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v19 = f0();
FuzzerInjectionPoint(15);
f0(f0, f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v19, v19, v19);