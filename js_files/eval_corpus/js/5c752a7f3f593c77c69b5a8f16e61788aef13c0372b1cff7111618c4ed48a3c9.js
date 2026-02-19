
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v4 = constructor().Float16Array;

C1 %= Int8Array;

const v6 = new v4(1024);

v6.includes(C1);