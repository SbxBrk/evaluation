
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    Object.defineProperty(C4, "length", { get: C4 });
FuzzerInjectionPoint(5);
    return C4.bind(f0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f0(); } catch (e) {}