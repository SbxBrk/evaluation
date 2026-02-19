
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,64,65535,-128,256,4294967297,-1,4294967296,257,-602666319];
FuzzerInjectionPoint(2);
const v8 = {

    h: v0,

    p(a4, a5) {
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

    f: 127,

    [-4294967295](a7) {
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
const v9 = {};
FuzzerInjectionPoint(12);
Object.defineProperty(v9, "h", { writable: true, enumerable: true, value: v9 });
FuzzerInjectionPoint(13);
const v10 = {};
FuzzerInjectionPoint(14);
v10.constructor.assign(v10, v9);