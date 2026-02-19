
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.toLocaleString();

v1.trimStart(this, this);

this.createExternalizableTwoByteString(v1);