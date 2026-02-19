
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([220977.31185610103,-Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
const v4 = new Int16Array(16);
FuzzerInjectionPoint(3);
const v6 = { 268435439: v1, 10000: 352585565 };
FuzzerInjectionPoint(4);
v6[1864] = v6;
FuzzerInjectionPoint(5);
v6[5] = v4;
FuzzerInjectionPoint(6);
d8.serializer.serialize(v6);
FuzzerInjectionPoint(7);