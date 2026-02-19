
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const t2 = {};
FuzzerInjectionPoint(4);
        t2.c = this;
FuzzerInjectionPoint(5);
        Object.defineProperty({}, "c", { writable: true, enumerable: true, value: a2 });
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C0(C0);