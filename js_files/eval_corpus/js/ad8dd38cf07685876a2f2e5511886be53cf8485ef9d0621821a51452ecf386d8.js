
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
JSON.parse(this.createExternalizableTwoByteString(JSON.stringify(1.420233575706156e+308)));