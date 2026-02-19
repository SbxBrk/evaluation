
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3596);
FuzzerInjectionPoint(2);
for (let v3 = 0; v3 < 25; v3++) {
FuzzerInjectionPoint(3);
    v2["p" + v3] = v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
            let v7 = 0;
FuzzerInjectionPoint(8);
            [,v7] = v2;
FuzzerInjectionPoint(9);
            return [v7, 10];
FuzzerInjectionPoint(10);
        })();

        i9 | i9, i9;

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return BigInt64Array;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(19);
f6();