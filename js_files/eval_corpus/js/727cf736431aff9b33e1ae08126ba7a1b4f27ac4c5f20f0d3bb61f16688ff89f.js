
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v7 = 3690 >> [536870912,4];
FuzzerInjectionPoint(4);
        do {
FuzzerInjectionPoint(5);
            v7++;
FuzzerInjectionPoint(6);
        } while ((() => {
FuzzerInjectionPoint(7);
                const v10 = v7 < 5;
FuzzerInjectionPoint(8);
                v10 && v10;
FuzzerInjectionPoint(9);
                return v10;
FuzzerInjectionPoint(10);
            })())
FuzzerInjectionPoint(11);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(12);
            "p" + v12;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        for (let i17 = 0, i18 = 10; i18--, i18;) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return 3690;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v24 = f1();
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
    return v24;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);