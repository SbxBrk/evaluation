
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test;

const t1 = v2.FastCAPI;

const v4 = new t1();

function f6(a7, a8, a9) {

    v4.add_32bit_int(59173, 536870889);

    return 59173;

}

f6(v2, v2, f6());

%OptimizeFunctionOnNextCall(f6);

f6();