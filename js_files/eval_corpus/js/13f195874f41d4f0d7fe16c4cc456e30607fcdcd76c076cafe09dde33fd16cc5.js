
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    get a() {
FuzzerInjectionPoint(3);
        return undefined;
FuzzerInjectionPoint(4);
    },

    2894: undefined,

};
FuzzerInjectionPoint(7);
function f3(a4, a5) {
FuzzerInjectionPoint(8);
    this[189] = "gwx";
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = {};
FuzzerInjectionPoint(12);
v8.set = f3;
FuzzerInjectionPoint(13);
const v10 = new Proxy(v8, v8);
FuzzerInjectionPoint(14);
v10.preventExtensions = v10;
FuzzerInjectionPoint(15);
Object.seal(v10);