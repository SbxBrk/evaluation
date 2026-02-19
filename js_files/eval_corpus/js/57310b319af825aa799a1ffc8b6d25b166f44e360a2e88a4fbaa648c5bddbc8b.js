
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = [-128,1,-4294967296];
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            const v8 = v6[2];
FuzzerInjectionPoint(6);
            let v9 = 0;
FuzzerInjectionPoint(7);
            while ((() => {
FuzzerInjectionPoint(8);
                    const v11 = v9 < 6;
FuzzerInjectionPoint(9);
                    !v11;
FuzzerInjectionPoint(10);
                    return v11;
FuzzerInjectionPoint(11);
                })()) {
FuzzerInjectionPoint(12);
                v9++;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return v8;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
        f7();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C0();
FuzzerInjectionPoint(21);
new C0();