
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483649,10];
FuzzerInjectionPoint(2);
const v1 = [15];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v8 = {

        ...v1,

        get f() {
FuzzerInjectionPoint(7);
            return a3;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C9 extends f2 {

}
FuzzerInjectionPoint(14);
const v10 = new C9();
FuzzerInjectionPoint(15);
const v13 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(16);
const v14 = { f: v0, g: v10, type: v13 };
FuzzerInjectionPoint(17);
v14.toJSON = 1073741824;
FuzzerInjectionPoint(18);
JSON.parse(JSON.stringify(v14));