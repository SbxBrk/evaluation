
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v5 = new Proxy(this, {});
FuzzerInjectionPoint(4);
        v5[3953648775];
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C0();
FuzzerInjectionPoint(8);
new C0(v7);