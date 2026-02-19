
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3) {

    return -268435456n;

}

C1[Symbol.toPrimitive] = f2;

const v7 = C1 < 1024;

const t6 = d8.test.FastCAPI;

const v11 = new t6();

v11.clamp_compare_i32(v7);