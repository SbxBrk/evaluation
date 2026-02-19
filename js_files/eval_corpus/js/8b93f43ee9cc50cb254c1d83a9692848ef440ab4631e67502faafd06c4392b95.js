
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    (3).toSorted();
FuzzerInjectionPoint(3);
    return this;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(this, "asIntN", { configurable: true, enumerable: true, get: f1, set: f4 });
FuzzerInjectionPoint(9);
const v12 = {

    ["xdY"](a8) {
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
            super.asIntN();
FuzzerInjectionPoint(13);
        } catch(e10) {
FuzzerInjectionPoint(14);
            e10.stack;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    },

    __proto__: this,

};
FuzzerInjectionPoint(19);
v12.xdY();