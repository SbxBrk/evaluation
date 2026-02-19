
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

    const v4 = /r(?:foo)+/uds;

    function F5(a7, a8, a9) {

        if (!new.target) { throw 'must be called with new'; }

    }

    ("-105805342").replace(v4, F5);

    const v12 = this.constructor;

    try { new v12(); } catch (e) {}

}

new F0(F0, F0);