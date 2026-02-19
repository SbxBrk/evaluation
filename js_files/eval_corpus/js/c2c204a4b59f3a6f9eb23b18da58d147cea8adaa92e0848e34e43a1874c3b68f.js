
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
const v5 = C4.propertyIsEnumerable();
FuzzerInjectionPoint(5);
const v7 = {

    __proto__: v0,

    maxByteLength: -13,

    g: Math,

    maxByteLength: 1483491858,

    [Int16Array]: v5,

};
FuzzerInjectionPoint(12);
const v9 = d8.serializer;
FuzzerInjectionPoint(13);
const t12 = v9.serialize;
FuzzerInjectionPoint(14);
v9.deserialize(t12(v7));