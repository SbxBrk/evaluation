
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(3712);
FuzzerInjectionPoint(2);
const v4 = v3.join(44626);
FuzzerInjectionPoint(3);
const v7 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(4);
const v10 = {

    type: v7,

    [v4]: v4,

    [10](a9) {
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(v10));