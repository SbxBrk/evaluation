
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /La|bc/vsgiy;
FuzzerInjectionPoint(2);
const t1 = (v0 != v0).constructor;
FuzzerInjectionPoint(3);
const v3 = new t1();
FuzzerInjectionPoint(4);
const v4 = { arguments: v3 };
FuzzerInjectionPoint(5);
const v6 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v6.serialize;
FuzzerInjectionPoint(7);
v6.deserialize(t5(v4));
FuzzerInjectionPoint(8);