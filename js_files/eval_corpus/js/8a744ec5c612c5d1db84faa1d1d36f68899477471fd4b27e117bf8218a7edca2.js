
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F5(a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C8 extends F5 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        super();
FuzzerInjectionPoint(10);
        let v12 = 0;
FuzzerInjectionPoint(11);
        while ((() => {
FuzzerInjectionPoint(12);
                const v14 = v12 < 30271;
FuzzerInjectionPoint(13);
                F0[10] = this;
FuzzerInjectionPoint(14);
                return v14;
FuzzerInjectionPoint(15);
            })()) {
FuzzerInjectionPoint(16);
            v12++;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C8(F0, C8);