
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(4);
    const v9 = { [a3]: v8 };
FuzzerInjectionPoint(5);
    ("-9223372036854775807").length;
FuzzerInjectionPoint(6);
    JSON.parse(JSON.stringify(v9));
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F1(F1);
FuzzerInjectionPoint(9);