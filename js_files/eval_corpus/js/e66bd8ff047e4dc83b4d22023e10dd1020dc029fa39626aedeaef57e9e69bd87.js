
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        const v3 = `
FuzzerInjectionPoint(4);
            /(?<!)?/udy;
FuzzerInjectionPoint(5);
        `;
FuzzerInjectionPoint(6);
        eval(v3);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C0();
FuzzerInjectionPoint(10);
try { v7.m(v7, v7, v7); } catch (e) {}