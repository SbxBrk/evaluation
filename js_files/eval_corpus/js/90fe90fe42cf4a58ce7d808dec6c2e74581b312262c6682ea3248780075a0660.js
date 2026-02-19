
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    toString(a1) {
FuzzerInjectionPoint(3);
        return a1;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
const v5 = new Int16Array(3712);
FuzzerInjectionPoint(7);
const v6 = v5.join(v2);
FuzzerInjectionPoint(8);
function f7(a8) {
FuzzerInjectionPoint(9);
    return a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f7.constructor;
FuzzerInjectionPoint(12);
try { v9(v6); } catch (e) {}