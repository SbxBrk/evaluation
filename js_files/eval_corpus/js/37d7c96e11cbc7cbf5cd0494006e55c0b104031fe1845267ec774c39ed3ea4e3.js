
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = ([-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308]).toLocaleString();
FuzzerInjectionPoint(4);
    return JSON.stringify({ type: v4 });
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = v1.Intl;
FuzzerInjectionPoint(7);
v8.toString = f2;
FuzzerInjectionPoint(8);
const t7 = v8.Segmenter;
FuzzerInjectionPoint(9);
const v10 = new t7();
FuzzerInjectionPoint(10);
const t9 = v10.constructor;
FuzzerInjectionPoint(11);
const v12 = new t9();
FuzzerInjectionPoint(12);
new Uint8Array(v12.segment(v8));
FuzzerInjectionPoint(13);