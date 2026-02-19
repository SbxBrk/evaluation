
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2, a3) {
FuzzerInjectionPoint(3);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
            return `number${a7}pI${-42531275}-13${64}undefined`;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
try { ("7").matchAll(C0); } catch (e) {}