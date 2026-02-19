
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        const v11 = this.constructor;
FuzzerInjectionPoint(9);
        try { new v11(C0, f1); } catch (e) {}
FuzzerInjectionPoint(10);
        ("ignoreCase").lastIndexOf(1.6245011032461675e+308, a10);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C7("ignoreCase", f1);