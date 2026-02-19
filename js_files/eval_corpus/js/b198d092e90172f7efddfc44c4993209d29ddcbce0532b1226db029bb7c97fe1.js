
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 10; v3++) {
FuzzerInjectionPoint(3);
        ("p").substr(a2);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(8);
        const v10 = this.constructor;
FuzzerInjectionPoint(9);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(10);
        f0();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C6();