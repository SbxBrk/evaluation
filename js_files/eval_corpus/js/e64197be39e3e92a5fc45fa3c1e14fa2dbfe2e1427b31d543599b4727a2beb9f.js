
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = [];
FuzzerInjectionPoint(8);
const v7 = {

    __proto__: v3,

    valueOf() {
FuzzerInjectionPoint(11);
        this.push(f2);
FuzzerInjectionPoint(12);
        this.includes();
FuzzerInjectionPoint(13);
        return F0;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v7.copyWithin(F0, v7);
FuzzerInjectionPoint(17);
v7.valueOf();