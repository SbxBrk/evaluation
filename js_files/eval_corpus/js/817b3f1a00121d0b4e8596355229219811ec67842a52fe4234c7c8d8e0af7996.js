
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    /ab|ca\b!/musy;

`;

JSON.parse(this.createExternalizableTwoByteString(JSON.stringify({ type: v0 })));