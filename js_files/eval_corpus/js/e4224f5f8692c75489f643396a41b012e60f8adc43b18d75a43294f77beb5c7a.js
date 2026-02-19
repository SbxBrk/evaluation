
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(4);
            let v5 = 10;
FuzzerInjectionPoint(5);
            v5--;
FuzzerInjectionPoint(6);
            return [v5, v5];
FuzzerInjectionPoint(7);
        })();

        i8;

        i7--, i7++, i8--) {
FuzzerInjectionPoint(10);
        v2[622] %= i7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f3(f3);
FuzzerInjectionPoint(15);
v16(v16, f3, v16, 4096);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();