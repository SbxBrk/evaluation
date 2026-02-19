
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4) {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 25; v5++) {
FuzzerInjectionPoint(4);
            this["p" + v5] = v5;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v8 = new C0(C0, C0, C0);
FuzzerInjectionPoint(9);
const v9 = new C0();
FuzzerInjectionPoint(10);
for (const v10 in v9) {
FuzzerInjectionPoint(11);
    delete v8[v10];
FuzzerInjectionPoint(12);
}