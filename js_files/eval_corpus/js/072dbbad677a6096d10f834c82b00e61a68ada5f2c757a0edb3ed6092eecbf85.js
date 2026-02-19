
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(3);
            function f3(a4) {
FuzzerInjectionPoint(4);
                a4--;
FuzzerInjectionPoint(5);
                return { f: a4 };
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            const v7 = f3(1410);
FuzzerInjectionPoint(8);
            f3(v7);
FuzzerInjectionPoint(9);
            return [0, v7];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            i10.e = i9;
FuzzerInjectionPoint(13);
            i10.e = i10;
FuzzerInjectionPoint(14);
            return i9;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();