
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 2;
FuzzerInjectionPoint(3);
    const v2 = v1--;
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        for (let [i8, i9] = (() => {
FuzzerInjectionPoint(6);
                -9007199254740990 - -9007199254740990;
FuzzerInjectionPoint(7);
                return [-9007199254740990, 10];
FuzzerInjectionPoint(8);
            })();

            i9;

            (() => {
FuzzerInjectionPoint(11);
                const v15 = new Int32Array(--i9 + v1);
FuzzerInjectionPoint(12);
                v15[1073741823] = v15;
FuzzerInjectionPoint(13);
            })()) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return a4;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v18 = f3(v2);
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
    f3(v1);
FuzzerInjectionPoint(21);
    return v18;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();