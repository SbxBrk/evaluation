
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.SyntaxError;
FuzzerInjectionPoint(2);
const v6 = t0();
FuzzerInjectionPoint(3);
const v8 = new Map();
FuzzerInjectionPoint(4);
v8.set(v6);
FuzzerInjectionPoint(5);
const v12 = {

    maxByteLength: 65537,

    e: 65537,

    type: -5.0,

    set f(a11) {
FuzzerInjectionPoint(10);
    },

    c: v8,

    1073741825: 1000.0,

    type: "source",

};
FuzzerInjectionPoint(15);
d8.serializer.serialize(v12);