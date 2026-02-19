
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

    constructor(a5, a6) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        let v7 = 0;
FuzzerInjectionPoint(8);
        while ((() => {
FuzzerInjectionPoint(9);
                const v9 = v7 < 30271;
FuzzerInjectionPoint(10);
                this.f = 536870887;
FuzzerInjectionPoint(11);
                return v9;
FuzzerInjectionPoint(12);
            })()) {
FuzzerInjectionPoint(13);
            v7++;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C3(F0, C3);