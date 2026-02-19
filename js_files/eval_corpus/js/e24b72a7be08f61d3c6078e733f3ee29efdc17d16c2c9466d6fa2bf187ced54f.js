
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    const v5 = { [1467691842n]: -65536n };

}

class C6 {

    constructor(a8) {

    }

}

for (let v9 = 0; v9 < 32; v9++) {

    try { ("p").search(f2); } catch (e) {}

}

new C6();