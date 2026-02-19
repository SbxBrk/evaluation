
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = {};
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        [536870912,4];
FuzzerInjectionPoint(5);
        for (let [i8, i9] = (() => {
FuzzerInjectionPoint(6);
                0 !== 0;
FuzzerInjectionPoint(7);
                return [0, 10];
FuzzerInjectionPoint(8);
            })();

            (() => {
FuzzerInjectionPoint(10);
                i9 !== i9;
FuzzerInjectionPoint(11);
                const v11 = i8 !== i8;
FuzzerInjectionPoint(12);
                v11 && v11;
FuzzerInjectionPoint(13);
                return i8;
FuzzerInjectionPoint(14);
            })();

            ) {
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return f3;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f3();
FuzzerInjectionPoint(20);
    f3();
FuzzerInjectionPoint(21);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
    f3();
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();