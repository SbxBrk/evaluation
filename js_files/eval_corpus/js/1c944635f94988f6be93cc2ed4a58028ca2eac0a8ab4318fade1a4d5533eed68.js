
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint32Array {

    static valueOf(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        function f7(a8, a9) {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v12 = ["function"];
FuzzerInjectionPoint(7);
        v12[1] = v12;
FuzzerInjectionPoint(8);
        Worker(f7, { arguments: v12, type: "function" });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { C1.valueOf(); } catch (e) {}