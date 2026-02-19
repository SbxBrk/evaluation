
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
new C0();
FuzzerInjectionPoint(5);
new C0();
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const t6 = a5.constructor;
FuzzerInjectionPoint(8);
    new t6();
FuzzerInjectionPoint(9);
    const v9 = { ...a6 };
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f4(v1);
FuzzerInjectionPoint(13);
const t12 = f4(v10).constructor;
FuzzerInjectionPoint(14);
new t12();
FuzzerInjectionPoint(15);
f4(v1, v1);
FuzzerInjectionPoint(16);
const v15 = { ...v10 };