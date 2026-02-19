
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 2;
FuzzerInjectionPoint(3);
    const v5 = --v4;
FuzzerInjectionPoint(4);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
            0 >>> 0;
FuzzerInjectionPoint(6);
            return [0, v5];
FuzzerInjectionPoint(7);
        })();

        i9;

        (() => {
FuzzerInjectionPoint(10);
            const v12 = v4 / i9;
FuzzerInjectionPoint(11);
            let v13 = --i9;
FuzzerInjectionPoint(12);
            v13--;
FuzzerInjectionPoint(13);
            let v15 = v13 | v12;
FuzzerInjectionPoint(14);
            v15++;
FuzzerInjectionPoint(15);
            const v18 = new Int32Array(v15);
FuzzerInjectionPoint(16);
            v18[8] = v18;
FuzzerInjectionPoint(17);
        })()) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v21 = f0(f0, f0, f0);
FuzzerInjectionPoint(22);
f0(v21, f0, v21);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();