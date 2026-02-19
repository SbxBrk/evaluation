
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    this[4294967296] = "gwx";
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = {

    set d(a6) {
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v7.set = f0;
FuzzerInjectionPoint(10);
const v9 = new Proxy(v7, v7);
FuzzerInjectionPoint(11);
v9.preventExtensions = v9;
FuzzerInjectionPoint(12);
Object.seal(v9);