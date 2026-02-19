
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(2);
const v4 = /a\sc+/musg;
FuzzerInjectionPoint(3);
gc({ execution: "async" }).then(v4, v3);
FuzzerInjectionPoint(4);