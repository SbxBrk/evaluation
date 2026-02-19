
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(3);
            class C2 {

            }
FuzzerInjectionPoint(5);
            C2.bind(f0, 0, C2, f0);
FuzzerInjectionPoint(6);
            function f4(a5) {
FuzzerInjectionPoint(7);
                const v6 = a5 >>> a5;
FuzzerInjectionPoint(8);
                const v7 = v6 + v6;
FuzzerInjectionPoint(9);
                v7 >>> v7;
FuzzerInjectionPoint(10);
                return v6;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            f4(0);
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
            return [0, 10];
FuzzerInjectionPoint(15);
        })();

        (() => {
FuzzerInjectionPoint(17);
            const v13 = i12++;
FuzzerInjectionPoint(18);
            v13 / v13;
FuzzerInjectionPoint(19);
            return i11;
FuzzerInjectionPoint(20);
        })();

        ) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();