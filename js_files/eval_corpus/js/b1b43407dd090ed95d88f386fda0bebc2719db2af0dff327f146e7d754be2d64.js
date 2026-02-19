
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(a4 ^ Int32Array);
FuzzerInjectionPoint(3);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(4);
            let v9 = 10;
FuzzerInjectionPoint(5);
            v9--;
FuzzerInjectionPoint(6);
            return [v7, v9];
FuzzerInjectionPoint(7);
        })();

        i12;

        Uint8Array--, i11++, i12--) {
FuzzerInjectionPoint(10);
        Uint8Array[622] %= i11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Int32Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v20 = f1(Int32Array, f1, f1);
FuzzerInjectionPoint(15);
const v21 = f1(v20, v20, Int32Array);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v21, v20, Int32Array);