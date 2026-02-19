
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    o(a4, a5) {
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
            const v7 = F0 + v6;
FuzzerInjectionPoint(8);
            v7.codePointAt(v7);
FuzzerInjectionPoint(9);
            Object.defineProperty(a5, "c", { value: v7 });
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v11 = new C2();
FuzzerInjectionPoint(14);
try { v11.o(Math, Proxy); } catch (e) {}