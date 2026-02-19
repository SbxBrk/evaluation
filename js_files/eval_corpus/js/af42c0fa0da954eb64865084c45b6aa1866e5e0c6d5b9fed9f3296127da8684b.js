
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = new Uint8Array();
FuzzerInjectionPoint(3);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(4);
            let v6 = 10;
FuzzerInjectionPoint(5);
            v6--;
FuzzerInjectionPoint(6);
            return [a3, v6];
FuzzerInjectionPoint(7);
        })();

        i9;

        v5--, i8++, i9--) {
FuzzerInjectionPoint(10);
        v5[622] %= i8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(15);
f0(v17, v17, v17);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();