
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-18169];

function F4(a6, a7, a8, a9) {

    if (!new.target) { throw 'must be called with new'; }

    a8.search();

    const v11 = this.constructor;

    try { new v11(v1, "catch", "catch"); } catch (e) {}

}

new F4(1343769556, "catch", "q");