
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
        const v7 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v7(); } catch (e) {}
FuzzerInjectionPoint(7);
        this.constructor = f0;
FuzzerInjectionPoint(8);
        const v9 = this.constructor;
FuzzerInjectionPoint(9);
        let v10;
FuzzerInjectionPoint(10);
        try { v10 = new v9(f0); } catch (e) {}
FuzzerInjectionPoint(11);
        v10.length;
FuzzerInjectionPoint(12);
    }

    #f;

    #c = f0;

}
FuzzerInjectionPoint(16);
new C1();
FuzzerInjectionPoint(17);
/\u{12345}\u{23456}/dvi;