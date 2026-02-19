
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
class C2 {

    p(a4, a5) {
FuzzerInjectionPoint(4);
        Object.defineProperty(v1, -2, { writable: true, enumerable: true, value: this });
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C2();
FuzzerInjectionPoint(8);
try { v6.p(); } catch (e) {}