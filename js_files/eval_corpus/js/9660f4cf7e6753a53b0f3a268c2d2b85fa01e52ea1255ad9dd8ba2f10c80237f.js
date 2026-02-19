
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

    n(a4, a5) {
FuzzerInjectionPoint(6);
        const v6 = a5.__proto__;
FuzzerInjectionPoint(7);
        function f7() {
FuzzerInjectionPoint(8);
            Int32Array(a4, C2);
FuzzerInjectionPoint(9);
            return Int32Array;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(v6, "prototype", { get: f7 });
FuzzerInjectionPoint(12);
        this instanceof v6;
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v11 = new C2();
FuzzerInjectionPoint(16);
try { v11.n(F0, F0); } catch (e) {}