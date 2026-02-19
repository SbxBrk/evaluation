
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        let v6 = 10;
FuzzerInjectionPoint(4);
        for (; v6--;) {
FuzzerInjectionPoint(5);
            try { new a5(this, -1713667854, v6); } catch (e) {}
FuzzerInjectionPoint(6);
            typeof 8 === "bigint";
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C3(C3);