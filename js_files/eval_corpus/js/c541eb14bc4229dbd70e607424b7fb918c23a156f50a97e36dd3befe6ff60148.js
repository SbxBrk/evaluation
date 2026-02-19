
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.createExternalizableTwoByteString("2147483649");

const t0 = this.Intl.NumberFormat;

t0().formatRange(-1161140658n, v3);