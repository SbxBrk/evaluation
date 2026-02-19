
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            let v5 = 10;
FuzzerInjectionPoint(4);
            v5--;
FuzzerInjectionPoint(5);
            return [a3, v5];
FuzzerInjectionPoint(6);
        })();

        i8;

        Uint8Array--, i7++, i8--) {
FuzzerInjectionPoint(9);
        Uint8Array[622] %= i7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0, f0, v16);