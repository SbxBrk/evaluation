
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2, a3) {
FuzzerInjectionPoint(3);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
            const v6 = "p" + v4;
FuzzerInjectionPoint(5);
            a3[v6] = v4;
FuzzerInjectionPoint(6);
            Object.defineProperty(C0, "c", { value: v6 });
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v9 = new C0();
FuzzerInjectionPoint(11);
try { v9.o(Math, Proxy); } catch (e) {}