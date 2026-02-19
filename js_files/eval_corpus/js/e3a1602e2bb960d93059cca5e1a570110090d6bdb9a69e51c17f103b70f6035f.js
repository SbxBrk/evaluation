
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = (13183).m(); } catch (e) {}
FuzzerInjectionPoint(3);
const v3 = ([220977.31185610103,-Infinity]).toLocaleString();
FuzzerInjectionPoint(4);
const v6 = new Int16Array(16);
FuzzerInjectionPoint(5);
const v8 = { 268435439: v3, 10000: 352585565 };
FuzzerInjectionPoint(6);
v8[1864] = v1;
FuzzerInjectionPoint(7);
v8[5] = v6;
FuzzerInjectionPoint(8);
d8.serializer.serialize(v8);
FuzzerInjectionPoint(9);