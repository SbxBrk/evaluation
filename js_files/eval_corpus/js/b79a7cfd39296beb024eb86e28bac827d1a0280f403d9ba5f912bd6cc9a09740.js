
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = new Uint8Array(4096);
FuzzerInjectionPoint(3);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(4);
            let v5 = 10;
FuzzerInjectionPoint(5);
            v5--;
FuzzerInjectionPoint(6);
            return [-12, v5];
FuzzerInjectionPoint(7);
        })();

        i8;

        i7--, i7++, i8--) {
FuzzerInjectionPoint(10);
        v4[622] %= i7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = f0();
FuzzerInjectionPoint(17);
t15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();