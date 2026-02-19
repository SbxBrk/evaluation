
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    gc();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
const v8 = new WeakMap();
FuzzerInjectionPoint(6);
class C9 {

    static {
FuzzerInjectionPoint(8);
        gc();
FuzzerInjectionPoint(9);
    }

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        v8.set(this);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v17 = new C9();
FuzzerInjectionPoint(15);
const t14 = v17.constructor;
FuzzerInjectionPoint(16);
new t14();
FuzzerInjectionPoint(17);
("o").lastIndexOf(Uint8Array);