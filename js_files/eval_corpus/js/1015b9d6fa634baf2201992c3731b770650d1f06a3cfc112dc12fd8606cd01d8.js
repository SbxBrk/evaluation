
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}

class C2 extends F0 {

    static {
FuzzerInjectionPoint(6);
        function f4() {
FuzzerInjectionPoint(7);
            return f4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function f5(a6) {
FuzzerInjectionPoint(10);
            return C2;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        Object.defineProperty(this, -2, { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(13);
    }

}