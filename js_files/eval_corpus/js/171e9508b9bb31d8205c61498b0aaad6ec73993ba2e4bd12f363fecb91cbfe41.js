
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        ["asyncIterator"](a3) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = {};
FuzzerInjectionPoint(9);
v6.getPrototypeOf = f0;
FuzzerInjectionPoint(10);
const v8 = new Proxy(Int16Array, v6);
FuzzerInjectionPoint(11);
for (const v9 in v8) {
FuzzerInjectionPoint(12);
}