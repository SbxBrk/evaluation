
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /La|bc/vsgiy;
FuzzerInjectionPoint(2);
const t1 = (v2 > v2).constructor;
FuzzerInjectionPoint(3);
const v5 = new t1("number");
FuzzerInjectionPoint(4);
const v7 = {

    type: "number",

    get b() {
FuzzerInjectionPoint(7);
    },

    536870889: 151724914,

    maxByteLength: 151724914,

    arguments: v5,

};
FuzzerInjectionPoint(12);
const t11 = d8.serializer.serialize;
FuzzerInjectionPoint(13);
t11(v7);