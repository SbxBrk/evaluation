
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = -27319;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(5);
            let v6 = 256;
FuzzerInjectionPoint(6);
            v6--;
FuzzerInjectionPoint(7);
            return [v4, v6];
FuzzerInjectionPoint(8);
        })();

        (() => {
FuzzerInjectionPoint(10);
            const v13 = Math.constructor;
FuzzerInjectionPoint(11);
            v13.entries(Int16Array, v13.is(i8, 0.440743586968144));
FuzzerInjectionPoint(12);
            return i9 % i9;
FuzzerInjectionPoint(13);
        })();

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v21 = f0(f0, f0, f0);
FuzzerInjectionPoint(19);
f0(v21, f0, v21);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(f0, v21, v21);