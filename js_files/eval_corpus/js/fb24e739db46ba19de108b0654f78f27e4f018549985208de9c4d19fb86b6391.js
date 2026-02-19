
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = [v0];
FuzzerInjectionPoint(6);
Object.defineProperty(Symbol, "toString", { writable: true, configurable: true, value: f1 });
FuzzerInjectionPoint(7);
const v7 = {

    valueOf() {
FuzzerInjectionPoint(9);
        return v3.fill(this, Symbol);
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v7.valueOf();