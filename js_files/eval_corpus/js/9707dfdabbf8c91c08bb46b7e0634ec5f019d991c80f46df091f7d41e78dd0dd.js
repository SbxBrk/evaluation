
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    gc();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const v9 = new WeakMap();
FuzzerInjectionPoint(6);
class C10 {

    static {
FuzzerInjectionPoint(8);
        gc();
FuzzerInjectionPoint(9);
    }

    constructor(a15, a16) {
FuzzerInjectionPoint(11);
        v9.set(this);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v18 = new C10();
FuzzerInjectionPoint(15);
const t14 = v18.constructor;
FuzzerInjectionPoint(16);
new t14();
FuzzerInjectionPoint(17);
("o").lastIndexOf(Uint8Array);