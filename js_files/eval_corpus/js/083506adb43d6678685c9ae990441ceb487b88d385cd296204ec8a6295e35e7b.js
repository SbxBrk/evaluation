
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static n(a2, a3) {
FuzzerInjectionPoint(3);
        async function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            let v9;
FuzzerInjectionPoint(5);
            try { v9 = a7(); } catch (e) {}
FuzzerInjectionPoint(6);
            const v10 = await v9;
FuzzerInjectionPoint(7);
            try { v10.call(v10, v10, a2, v10); } catch (e) {}
FuzzerInjectionPoint(8);
            return f5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(Set, f5);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
C0.n();