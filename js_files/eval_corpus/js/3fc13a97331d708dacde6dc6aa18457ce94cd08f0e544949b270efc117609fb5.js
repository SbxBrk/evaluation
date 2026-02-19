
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
    let v6 = -2147483649;
FuzzerInjectionPoint(6);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
            class C7 extends f0 {

            }
FuzzerInjectionPoint(9);
            return [v6, 0];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            i10--;
FuzzerInjectionPoint(13);
            const v12 = i10 % i10;
FuzzerInjectionPoint(14);
            v6 **= v12;
FuzzerInjectionPoint(15);
            return v12;
FuzzerInjectionPoint(16);
        })();

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v6;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f2();
FuzzerInjectionPoint(22);
const v18 = f2();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(24);
f2(v18, f0, v17);