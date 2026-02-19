
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        const v4 = `constructor${this}string`;
FuzzerInjectionPoint(4);
        try { new a3(-2.2250738585072014e-308, v4, ...v4, v4, ...v4); } catch (e) {}
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            delete arguments[v6];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C1(C1);