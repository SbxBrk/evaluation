
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    eval();
FuzzerInjectionPoint(5);
    class C7 {

        static {
FuzzerInjectionPoint(7);
            Object.defineProperty([-128,2038265685,9,-3], 4294967295, { enumerable: true, set: eval });
FuzzerInjectionPoint(8);
            function f11() {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            function f12(a13) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            Object.defineProperty(Map, "constructor", { configurable: true, enumerable: true, get: f11, set: f12 });
FuzzerInjectionPoint(13);
            v0.constructor;
FuzzerInjectionPoint(14);
            try { (3.0).reduce(); } catch (e) {}
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();