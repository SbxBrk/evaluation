
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);

const v2 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];

const v7 = new ArrayBuffer(128, { maxByteLength: 65537 });

const v9 = new Float64Array(v7);

v9.set(v2);

const t4 = v1.Float16Array;

new t4(v9);