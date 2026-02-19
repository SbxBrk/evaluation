
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
class C2 {

    o(a4, a5) {
FuzzerInjectionPoint(7);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
            const v7 = C0 + v6;
FuzzerInjectionPoint(9);
            v7.codePointAt(v7);
FuzzerInjectionPoint(10);
            Object.defineProperty(a5, "c", { value: v7 });
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v10 = new C2();
FuzzerInjectionPoint(15);
try { v10.o(Math, C1); } catch (e) {}