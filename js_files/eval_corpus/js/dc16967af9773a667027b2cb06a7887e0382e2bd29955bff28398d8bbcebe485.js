
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(1024);
FuzzerInjectionPoint(2);
class C3 {

    m(a5) {
FuzzerInjectionPoint(4);
        function f6(a7, a8) {
FuzzerInjectionPoint(5);
            return v2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v11 = ["function",this];
FuzzerInjectionPoint(8);
        this[v2] = v11;
FuzzerInjectionPoint(9);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v14 = new C3();
FuzzerInjectionPoint(13);
try { v14.m(1024, 1024, v2, v14, Uint32Array); } catch (e) {}