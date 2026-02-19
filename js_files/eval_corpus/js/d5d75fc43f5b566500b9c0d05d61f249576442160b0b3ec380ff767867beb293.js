
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f3() {
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f4(a5) {
FuzzerInjectionPoint(11);
    const v7 = constructor(f0, a5, constructor, a5, a5);
FuzzerInjectionPoint(12);
    const v10 = {

        get unscopables() {
FuzzerInjectionPoint(14);
            return this.constructor;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v10.unscopables.entries(v7);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4(f3);