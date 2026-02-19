
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #d;

    n(a4, a5) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            this.#d = a5;
FuzzerInjectionPoint(6);
        } catch(e6) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

    d = -2;

}
FuzzerInjectionPoint(11);
const v7 = new C2();
FuzzerInjectionPoint(12);
const v8 = C2 % -36909;
FuzzerInjectionPoint(13);
const v9 = new C2();
FuzzerInjectionPoint(14);
const v10 = new C2();
FuzzerInjectionPoint(15);
v9.d = v8;
FuzzerInjectionPoint(16);
const v12 = [-36909,-36909,-36909,-36909,-36909];
FuzzerInjectionPoint(17);
Reflect.apply(v10.n, v7, v12);