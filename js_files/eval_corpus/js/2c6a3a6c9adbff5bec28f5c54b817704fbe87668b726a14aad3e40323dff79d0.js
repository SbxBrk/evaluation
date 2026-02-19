
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v8 = {

        ["xdY"](a4) {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                super.asIntN();
FuzzerInjectionPoint(8);
            } catch(e6) {
FuzzerInjectionPoint(9);
                e6.stack;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v8.xdY();
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(C0, "constructor", { configurable: true, enumerable: true, get: f1 });
FuzzerInjectionPoint(17);
C0.constructor;