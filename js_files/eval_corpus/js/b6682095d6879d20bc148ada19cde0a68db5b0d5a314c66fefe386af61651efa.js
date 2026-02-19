
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Uint16Array.toJSON = Uint8Array;
FuzzerInjectionPoint(4);
class C3 {

    m(a5) {
FuzzerInjectionPoint(6);
        function f6(a7, a8) {
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v11 = ["function",this];
FuzzerInjectionPoint(10);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(11);
    }

    [C1] = Uint16Array;

}
FuzzerInjectionPoint(14);
const v14 = new C3();
FuzzerInjectionPoint(15);
try { v14.m(v14); } catch (e) {}