
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString(a2, a4);
FuzzerInjectionPoint(4);
    JSON.parse(JSON.stringify({ [a2]: v7 }));
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0(F0);
FuzzerInjectionPoint(7);