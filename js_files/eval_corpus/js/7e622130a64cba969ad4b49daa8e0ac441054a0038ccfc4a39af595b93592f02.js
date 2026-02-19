
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {

    __proto__: null,

    valueOf() {
FuzzerInjectionPoint(4);
        return super[this];
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
const v11 = {

    n(a5, a6, a7) {
FuzzerInjectionPoint(9);
        Reflect.apply(v3.valueOf, a5, v3);
FuzzerInjectionPoint(10);
        return null;
FuzzerInjectionPoint(11);
    },

};
FuzzerInjectionPoint(13);
try { v11.n(); } catch (e) {}