
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(2);
const v3 = v1.substring(10);
FuzzerInjectionPoint(3);
delete v3[v1];
FuzzerInjectionPoint(4);
let v5 = undefined;
FuzzerInjectionPoint(5);
v5--;
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    arguments.constructor.hasOwn(v5, v3);
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);