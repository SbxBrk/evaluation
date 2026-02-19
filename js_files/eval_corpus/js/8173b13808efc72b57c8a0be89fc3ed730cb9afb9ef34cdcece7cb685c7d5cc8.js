
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4294967297);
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
        const v11 = ["function",this,v2];
FuzzerInjectionPoint(8);
        Worker(f6, { arguments: v11, type: "function" });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v14 = new C3();
FuzzerInjectionPoint(12);
try { v14.m(4294967297, v14, v14, C3, v2); } catch (e) {}