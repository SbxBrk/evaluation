
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = constructor(constructor, constructor, constructor, C0);
FuzzerInjectionPoint(4);
v2.toJSON = v2;
FuzzerInjectionPoint(5);
class C3 {

    m(a5) {
FuzzerInjectionPoint(7);
        function f6(a7, a8) {
FuzzerInjectionPoint(8);
            return a7;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v11 = ["function",this];
FuzzerInjectionPoint(11);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(12);
    }

    constructor(a15, a16) {
FuzzerInjectionPoint(14);
        try { this.m(a15, a16, C3, a15, this); } catch (e) {}
FuzzerInjectionPoint(15);
    }

    [C0] = v2;

}
FuzzerInjectionPoint(18);
new C3();