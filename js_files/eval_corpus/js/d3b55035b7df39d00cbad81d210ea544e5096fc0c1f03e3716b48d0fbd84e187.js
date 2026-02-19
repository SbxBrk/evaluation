
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return -9007199254740991;

}

const v2 = {};

v2.valueOf = f1;

("-256").split(this.createExternalizableTwoByteString("-256"), v2);