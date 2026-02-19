
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
4.0 * 65537;
FuzzerInjectionPoint(2);
("undefined").constructor;
FuzzerInjectionPoint(3);
class C7 {

    static #f = C7;

    static {
FuzzerInjectionPoint(6);
        this.#f ??= this;
FuzzerInjectionPoint(7);
        C7?.[C7];
FuzzerInjectionPoint(8);
    }

    static toString(a11) {
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v13 = new C7();
FuzzerInjectionPoint(13);
switch (v13) {

    case -9223372036854775807:
FuzzerInjectionPoint(15);
        break;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new C7();
FuzzerInjectionPoint(18);
constructor(constructor).performance.measureMemory();