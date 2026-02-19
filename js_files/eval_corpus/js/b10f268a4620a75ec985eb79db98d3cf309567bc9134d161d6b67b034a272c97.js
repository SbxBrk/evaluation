
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    o(a2) {
FuzzerInjectionPoint(3);
        Object.defineProperty(this, "padStart", { writable: true, value: undefined });
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function f4() {
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f5(a6) {
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v3, "padStart", { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(14);
try { v3.o(); } catch (e) {}