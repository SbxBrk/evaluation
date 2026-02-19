
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /La|bc/vsgiy;
FuzzerInjectionPoint(2);
const t1 = (v1 > v1).constructor;
FuzzerInjectionPoint(3);
const v4 = new t1("number");
FuzzerInjectionPoint(4);
const v5 = { arguments: v4 };
FuzzerInjectionPoint(5);
const v7 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v7.serialize;
FuzzerInjectionPoint(7);
v7.deserialize(t5(v5));
FuzzerInjectionPoint(8);