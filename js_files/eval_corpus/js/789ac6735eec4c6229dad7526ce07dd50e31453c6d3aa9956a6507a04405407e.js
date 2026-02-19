
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    const v2 = /[xyz](?<a>)?/mug;

    try { ("exec").replace(v2, F0); } catch (e) {}

}

new F0();