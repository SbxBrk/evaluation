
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
new C1();
FuzzerInjectionPoint(7);
const v3 = new C1();
FuzzerInjectionPoint(8);
const t7 = v3.constructor;
FuzzerInjectionPoint(9);
const v5 = new t7();
FuzzerInjectionPoint(10);
const v6 = new C1();
FuzzerInjectionPoint(11);
const t10 = v6.constructor;
FuzzerInjectionPoint(12);
new t10();
FuzzerInjectionPoint(13);
v6.constructor = f0;
FuzzerInjectionPoint(14);
for (let v9 = 0; v9 < 10; v9++) {
FuzzerInjectionPoint(15);
    v3["p" + v9] = v9;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v12 = new C1();
FuzzerInjectionPoint(18);
const t17 = v12.constructor;
FuzzerInjectionPoint(19);
new t17(v5);