
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v3 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(7);
const v4 = v3.toLocaleString();
FuzzerInjectionPoint(8);
const v6 = {

    __proto__: v3,

    type: v4,

    type: v4,

    [v3]: 255,

    b: v3,

    valueOf() {
FuzzerInjectionPoint(15);
        return this;
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v6.push(C1);
FuzzerInjectionPoint(19);
JSON.parse(JSON.stringify(v6));