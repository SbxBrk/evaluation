
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
const v3 = new C0();
FuzzerInjectionPoint(6);
const t5 = v3.constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
for (let v6 = 0; v6 < 10; v6++) {
FuzzerInjectionPoint(9);
    v2["p" + v6] = v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = new C0();
FuzzerInjectionPoint(12);
const t11 = v9.constructor;
FuzzerInjectionPoint(13);
new t11();
FuzzerInjectionPoint(14);
const t13 = v9.constructor;
FuzzerInjectionPoint(15);
new t13();