
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return f1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(this, "asIntN", { configurable: true, enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(7);
const v10 = {

    ["xdY"](a6) {
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            super.asIntN();
FuzzerInjectionPoint(11);
        } catch(e8) {
FuzzerInjectionPoint(12);
            e8.stack;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    },

    __proto__: this,

};
FuzzerInjectionPoint(17);
v10.xdY();