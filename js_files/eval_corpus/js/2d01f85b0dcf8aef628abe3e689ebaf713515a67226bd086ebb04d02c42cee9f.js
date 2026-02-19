
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4(a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v7 = this.constructor;

        try { new v7(); } catch (e) {}

    }

    new F4();

}
FuzzerInjectionPoint(9);
f0();

f0();

for (const v13 of "execution") {
FuzzerInjectionPoint(12);
    gc("async");

}