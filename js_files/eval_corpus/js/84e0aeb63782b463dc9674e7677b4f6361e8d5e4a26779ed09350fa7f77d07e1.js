
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static get f() {
FuzzerInjectionPoint(3);
        gc();
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v4 = new C0();
FuzzerInjectionPoint(7);
const v5 = v4.constructor;
FuzzerInjectionPoint(8);
let v6 = new v5();
FuzzerInjectionPoint(9);
v6.__proto__ = v5;
FuzzerInjectionPoint(10);
v6 = Int8Array;
FuzzerInjectionPoint(11);
C0.f;
FuzzerInjectionPoint(12);
const v9 = new C0();
FuzzerInjectionPoint(13);
const t12 = v9.constructor;
FuzzerInjectionPoint(14);
new t12();
FuzzerInjectionPoint(15);
const v12 = new C0();
FuzzerInjectionPoint(16);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(17);
    const t16 = a14.constructor;
FuzzerInjectionPoint(18);
    new t16();
FuzzerInjectionPoint(19);
    return a15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f13(v4);
FuzzerInjectionPoint(22);
f13(v12);