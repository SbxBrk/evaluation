
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        let v3 = 0;
FuzzerInjectionPoint(4);
        while ((() => {
FuzzerInjectionPoint(5);
                const v5 = v3 < 30271;
FuzzerInjectionPoint(6);
                this.f = 536870887;
FuzzerInjectionPoint(7);
                return v5;
FuzzerInjectionPoint(8);
            })()) {
FuzzerInjectionPoint(9);
            v3++;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        this[this] = this;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C0();