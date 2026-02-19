
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        let v4 = undefined;
FuzzerInjectionPoint(4);
        const v5 = [-865879.4747004735];
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
                v4--;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            const v9 = { ...v5 };
FuzzerInjectionPoint(10);
            v9[0] = v9;
FuzzerInjectionPoint(11);
            v9[0] = v9;
FuzzerInjectionPoint(12);
            return C1;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f6();
FuzzerInjectionPoint(15);
        f6();
FuzzerInjectionPoint(16);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
        f6();
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C1(C1);
FuzzerInjectionPoint(21);
("4294967296")["4294967296"];