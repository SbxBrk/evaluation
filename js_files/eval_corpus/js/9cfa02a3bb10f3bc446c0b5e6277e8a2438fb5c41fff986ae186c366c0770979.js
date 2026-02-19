
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.createExternalizableTwoByteString("536870889");

function F3(a5, a6, a7) {

    if (!new.target) { throw 'must be called with new'; }

    JSON.parse(v2);

}

new F3();