
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        super.e *= ({ __proto__: this })[268435440n];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v8 = new C2(12668n, 268435440n);
FuzzerInjectionPoint(7);
new C2(v8, 268435440n);