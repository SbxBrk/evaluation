
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        const v3 = this.constructor;
FuzzerInjectionPoint(4);
        const v4 = `
FuzzerInjectionPoint(5);
            /(?<!)?/mdvsiy;
FuzzerInjectionPoint(6);
        `;
FuzzerInjectionPoint(7);
        v4.search(v3);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v7 = new C0();
FuzzerInjectionPoint(11);
try { v7.m(); } catch (e) {}