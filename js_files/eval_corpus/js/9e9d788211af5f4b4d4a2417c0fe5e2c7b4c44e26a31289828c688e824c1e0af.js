
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = this.Intl.PluralRules;

    new t1("pl");

    return this;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();