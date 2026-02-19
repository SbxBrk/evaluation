
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Uint16Array(C0);
FuzzerInjectionPoint(4);
v2.toJSON = v2;
FuzzerInjectionPoint(5);
class C3 {

    m(a5) {
FuzzerInjectionPoint(7);
        function f6(a7, a8) {
FuzzerInjectionPoint(8);
            return Uint16Array;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v11 = ["function",this];
FuzzerInjectionPoint(11);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(12);
    }

    [C0] = v2;

}
FuzzerInjectionPoint(15);
const v14 = new C3();
FuzzerInjectionPoint(16);
try { v14.m(C0, C0, Uint16Array, Uint16Array); } catch (e) {}