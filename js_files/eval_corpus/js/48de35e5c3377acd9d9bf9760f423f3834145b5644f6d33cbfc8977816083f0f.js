
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 127;

}

const v3 = this.DisposableStack;

const v4 = v3.__proto__;

v4.prepareStackTrace = f1;

try {

    WeakSet.add(v3, WeakSet, 127, v4);

} catch(e7) {

    e7.stack;

}