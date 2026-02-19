
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-23428,-204027001,-7866,-4294967295];

function F1(a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = new F1(v0);

try { v4.trim(); } catch (e) {}

gc({ execution: "async", type: "minor" });

const t6 = d8.test.FastCAPI;

new t6();