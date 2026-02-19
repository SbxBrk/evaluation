
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        let v8 = -986065731;
FuzzerInjectionPoint(7);
        [f3,v8,v8] = "function";
FuzzerInjectionPoint(8);
        Worker(f3, { type: "function" });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v11 = new C0();
FuzzerInjectionPoint(12);
try { v11.m(v11, v11, C0, v11); } catch (e) {}