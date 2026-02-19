
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(2);
const v2 = v1.toLocaleString(Int8Array);
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
const v6 = new Int16Array();
FuzzerInjectionPoint(7);
const v8 = new Int8Array(6);
FuzzerInjectionPoint(8);
const v9 = {

    [v8]: v6,

    __proto__: v1,

    a: v4,

    type: v2,

    1073741824: v4,

};
FuzzerInjectionPoint(15);
v9.toJSON = v8;
FuzzerInjectionPoint(16);
JSON.parse(JSON.stringify(v9));