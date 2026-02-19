
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-277257.7325945542,-5.126869404088872,83099.44539706875];

function f1() {

    const v3 = d8.test;

    const t3 = v3.FastCAPI;

    const v5 = new t3();

    v5[2786819098] = v0;

    try { v3.p(); } catch (e) {}

    try { v5.sum_uint64_as_number(d8, v5); } catch (e) {}

    return d8;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();