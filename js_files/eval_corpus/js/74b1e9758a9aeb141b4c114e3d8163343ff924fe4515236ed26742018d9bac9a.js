
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(4);
            0 !== 0;
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            i6 !== i6;
FuzzerInjectionPoint(9);
            const v8 = i5 !== i5;
FuzzerInjectionPoint(10);
            v8 && v8;
FuzzerInjectionPoint(11);
            return i5;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v14 = v1[7];
FuzzerInjectionPoint(16);
    v14 ?? v14;
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();