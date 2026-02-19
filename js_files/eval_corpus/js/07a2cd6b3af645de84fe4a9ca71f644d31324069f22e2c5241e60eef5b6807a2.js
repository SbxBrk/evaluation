
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.LeafInterfaceType;

new t0();

const v8 = new ArrayBuffer(127, { maxByteLength: 40334410 });

const v10 = new Uint16Array(v8);

new Int8Array(v10);