
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-23428,-204027001,-7866,-4294967295];

function F1(a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = new F1(v0);

let v5;

try { v5 = v4.trim(); } catch (e) {}

v5 ?? v5;

const v10 = { execution: "async", type: "minor" };

v10.execution;

gc(v10);

const t9 = d8.test.FastCAPI;

const v16 = new t9();

v16.add_all_overload(v5);