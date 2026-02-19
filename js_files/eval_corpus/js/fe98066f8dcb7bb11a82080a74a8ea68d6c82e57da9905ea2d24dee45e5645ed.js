
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (const v4 in "boolean") {
FuzzerInjectionPoint(5);
        const v5 = C1[v4];
FuzzerInjectionPoint(6);
        for (let [i9, i10] = (() => {
FuzzerInjectionPoint(7);
                let v7 = 10;
FuzzerInjectionPoint(8);
                v7--;
FuzzerInjectionPoint(9);
                return [0, v7];
FuzzerInjectionPoint(10);
            })();

            i9;

            ) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        v5 ?? v5;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2(f2());
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(f2);