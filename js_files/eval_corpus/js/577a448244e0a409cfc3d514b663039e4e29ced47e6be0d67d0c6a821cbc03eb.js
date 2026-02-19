
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.SyntaxError;
FuzzerInjectionPoint(2);
const v5 = t0();
FuzzerInjectionPoint(3);
const v7 = new Map();
FuzzerInjectionPoint(4);
v7.set(v5);
FuzzerInjectionPoint(5);
const v10 = {

    maxByteLength: 65537,

    e: 65537,

    type: "source",

    get f() {
FuzzerInjectionPoint(10);
        return this;
FuzzerInjectionPoint(11);
    },

    c: v7,

    1073741825: 1000.0,

};
FuzzerInjectionPoint(15);
d8.serializer.serialize(v10);