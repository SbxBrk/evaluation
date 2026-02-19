
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function f3(a4) {

        a4 = a1;

        typeof a1 === "string";

    }

    this.onmessage = f3;

}

new Worker(f0, { type: "function" });

function F15(a17, a18) {

    if (!new.target) { throw 'must be called with new'; }

    const v19 = [27100,3260,5];

    function f20() {

        const t12 = this.TypeError;

        t12(F15);

        const v24 = this.console;

        v24.profile(v24, this);

        v24 ?? v24;

    }

    ("p").substr(a18, a18);

    ("p").localeCompare(4294967295);

    Array.isArray(v19);

    const v35 = Array(43280);

    try { v35.flatMap(this); } catch (e) {}

    f20();

}

new F15();