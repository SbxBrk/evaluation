
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(15);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return 9007199254740992;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
v2[14] = v2;
FuzzerInjectionPoint(7);
const v10 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(8);
const v12 = new Int8Array(v10);
FuzzerInjectionPoint(9);
v12.set(v2);
FuzzerInjectionPoint(10);