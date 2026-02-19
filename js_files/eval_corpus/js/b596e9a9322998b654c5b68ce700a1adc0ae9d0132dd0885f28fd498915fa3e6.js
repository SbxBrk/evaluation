
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 127;

}

const v4 = this.DisposableStack.__proto__;

v4.prepareStackTrace = f1;

try {

    WeakSet.add(f1, f1, v4, v4, v4);

} catch(e7) {

    e7.stack;

    e7.stack;

}