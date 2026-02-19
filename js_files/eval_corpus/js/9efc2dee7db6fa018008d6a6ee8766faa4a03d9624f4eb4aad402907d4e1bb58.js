
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(4);
            let v6 = 10;
FuzzerInjectionPoint(5);
            v6--;
FuzzerInjectionPoint(6);
            return [127, v6];
FuzzerInjectionPoint(7);
        })();

        i9;

        i8--, i8++, i9--) {
FuzzerInjectionPoint(10);
        v3[622] %= i8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f4(f4);
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(4096);