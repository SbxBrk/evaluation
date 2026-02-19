
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
const v5 = new Int16Array();
FuzzerInjectionPoint(6);
const v7 = new Int8Array(6);
FuzzerInjectionPoint(7);
const v8 = {

    [6]: 6,

    [v7]: v5,

    f: v1,

    1073741824: v3,

    e: 6,

};
FuzzerInjectionPoint(14);
v8.toJSON = v7;
FuzzerInjectionPoint(15);
JSON.parse(JSON.stringify(v8));