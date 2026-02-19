
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    getTimezoneOffset(a2, a3) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            `number${a6}valueOf${9007199254740992}-13`;
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
try { ("7").matchAll(C0); } catch (e) {}