
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    let v6 = -27319;
FuzzerInjectionPoint(6);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
            class C7 extends f0 {

            }
FuzzerInjectionPoint(9);
            return [v6, 256];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            const v11 = i10 % i10;
FuzzerInjectionPoint(13);
            v6 **= v11;
FuzzerInjectionPoint(14);
            return v11;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return a4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f2();
FuzzerInjectionPoint(21);
const v17 = f2();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
f2(f2, v17, v16);