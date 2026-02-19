
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = this.console;
FuzzerInjectionPoint(6);
            const v10 = %WasmArray();
FuzzerInjectionPoint(7);
            v9.profile(a1, f0);
FuzzerInjectionPoint(8);
            i5--;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f15() {
FuzzerInjectionPoint(12);
        for (let i17 = 0;

            (() => {
FuzzerInjectionPoint(14);
                const v19 = i17 < 7;
FuzzerInjectionPoint(15);
                function f20() {
FuzzerInjectionPoint(16);
                    return i17;
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                return v19;
FuzzerInjectionPoint(19);
            })();

            i17++) {
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
        return f15;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f15();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0(f0));
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();