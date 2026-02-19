
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2() {

    const v4 = d8.test;

    const v5 = v4.FastCAPI;

    const v6 = new v5();

    v6.add_32bit_int(v5, 54.40512070079376);

    return v4;

}

C1.constructor = f2;

const t10 = C1.constructor;

t10();