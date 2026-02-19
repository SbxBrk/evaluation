
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #toString(a3, a4) {
FuzzerInjectionPoint(3);
    }

    constructor(a6) {
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 32; v7++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1();
FuzzerInjectionPoint(10);
new C1();
FuzzerInjectionPoint(11);
for (const v11 of "execution") {
FuzzerInjectionPoint(12);
    gc("async");
FuzzerInjectionPoint(13);
}