
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(1347059901);
FuzzerInjectionPoint(2);
class C3 {

    d = v2;

    m(a5) {
FuzzerInjectionPoint(5);
        function f6(a7, a8) {
FuzzerInjectionPoint(6);
            return a8;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v11 = ["function",this];
FuzzerInjectionPoint(9);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v14 = new C3();
FuzzerInjectionPoint(13);
try { v14.m(); } catch (e) {}