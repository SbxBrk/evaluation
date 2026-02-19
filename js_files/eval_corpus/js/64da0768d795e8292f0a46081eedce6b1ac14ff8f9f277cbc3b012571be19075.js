
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3596);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
            let v4 = 0;
FuzzerInjectionPoint(5);
            [,v4] = v2;
FuzzerInjectionPoint(6);
            return [v4, 10];
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            const v9 = Array();
FuzzerInjectionPoint(10);
            try { v9.filter(i7); } catch (e) {}
FuzzerInjectionPoint(11);
            return i6;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();