
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = Array(Array);
FuzzerInjectionPoint(4);
Object.defineProperty(v3, 1485219502, { value: -2.220446049250313e-16 });
FuzzerInjectionPoint(5);
class C5 extends f0 {

    valueOf(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
        Object.defineProperty(v3, "length", { writable: true, value: 257 });
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v11 = new C5();
FuzzerInjectionPoint(11);
try { v11.valueOf(v11); } catch (e) {}