
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ("268435456").codePointAt();
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return f3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
        f3 * 23588;
FuzzerInjectionPoint(8);
        return f5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = [536870912,4];
FuzzerInjectionPoint(11);
    for (let [i14, i15] = (() => {
FuzzerInjectionPoint(12);
            v11.b = 0;
FuzzerInjectionPoint(13);
            return [0, 10];
FuzzerInjectionPoint(14);
        })();

        i14;

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();