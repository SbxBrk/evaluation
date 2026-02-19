
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(3);
    const v3 = v2.toLocaleString();
FuzzerInjectionPoint(4);
    const v5 = new Int16Array(v2, Int8Array, Int8Array);
FuzzerInjectionPoint(5);
    const v6 = new Int8Array(v3, f0, f0);
FuzzerInjectionPoint(6);
    const v7 = { [v6]: v5, type: v3 };
FuzzerInjectionPoint(7);
    JSON.parse(JSON.stringify(v7));
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);