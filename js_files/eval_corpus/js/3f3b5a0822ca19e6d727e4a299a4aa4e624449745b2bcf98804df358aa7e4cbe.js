
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

}
FuzzerInjectionPoint(6);
const v2 = new C1();
FuzzerInjectionPoint(7);
const t6 = v2.constructor;
FuzzerInjectionPoint(8);
new t6();
FuzzerInjectionPoint(9);
const v5 = v2.constructor;
FuzzerInjectionPoint(10);
new v5();
FuzzerInjectionPoint(11);
new C1();
FuzzerInjectionPoint(12);
new C1();
FuzzerInjectionPoint(13);
function f9(a10, a11) {
FuzzerInjectionPoint(14);
    const v12 = a10.constructor;
FuzzerInjectionPoint(15);
    new v12(v5, v12, f9, a11, v2);
FuzzerInjectionPoint(16);
    new v12();
FuzzerInjectionPoint(17);
    const v15 = { ...a11 };
FuzzerInjectionPoint(18);
    return v2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = f9(v2);
FuzzerInjectionPoint(21);
v16.constructor = f0;
FuzzerInjectionPoint(22);
f9(v2, v2);
FuzzerInjectionPoint(23);
const v18 = { ...v16 };