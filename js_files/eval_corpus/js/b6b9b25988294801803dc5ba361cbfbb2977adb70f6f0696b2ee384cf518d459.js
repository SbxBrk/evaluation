
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = {

    valueOf(a2) {
FuzzerInjectionPoint(3);
        const v3 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(4);
        Object.defineProperty(v3, 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(5);
        const v4 = {};
FuzzerInjectionPoint(6);
        v4.constructor.preventExtensions(v3).pop(v4, v3);
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
v8.valueOf();