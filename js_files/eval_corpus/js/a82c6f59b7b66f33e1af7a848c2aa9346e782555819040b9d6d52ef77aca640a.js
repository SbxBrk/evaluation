
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        const v6 = new Proxy(this, {});
FuzzerInjectionPoint(4);
        return v6;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v7 = new C1();
FuzzerInjectionPoint(8);
v7.__lookupGetter__(13789n);