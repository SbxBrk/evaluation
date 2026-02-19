
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        get f() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v4 = {};
FuzzerInjectionPoint(10);
v4.getPrototypeOf = f0;
FuzzerInjectionPoint(11);
const v6 = new Proxy(Int16Array, v4);
FuzzerInjectionPoint(12);
for (const v7 in v6) {
FuzzerInjectionPoint(13);
}