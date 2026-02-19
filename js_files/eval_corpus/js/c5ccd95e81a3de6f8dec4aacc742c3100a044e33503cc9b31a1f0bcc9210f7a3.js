
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();

v1.buffer.transferToFixedLength(v1, Int16Array, Int16Array, v1);

const t1 = d8.test.FastCAPI;

const v7 = new t1();

try { v7.add_all_uint64_typed_array(v1); } catch (e) {}