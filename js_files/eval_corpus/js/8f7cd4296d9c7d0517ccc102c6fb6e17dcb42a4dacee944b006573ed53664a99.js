
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(4);
            let v6 = 10;
FuzzerInjectionPoint(5);
            v6--;
FuzzerInjectionPoint(6);
            Object.defineProperty(Array(49), "b", { get: Array, set: Array });
FuzzerInjectionPoint(7);
            return [-8, v6];
FuzzerInjectionPoint(8);
        })();

        i12;

        i11--, i11++, i12--) {
FuzzerInjectionPoint(11);
        v3[622] %= i11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v20 = f4(f4);
FuzzerInjectionPoint(16);
v20(Uint8Array, 4096, f4);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4(v20);