
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435441,-9007199254740992,4096,58369,1073741825,-9223372036854775807,921910954];
FuzzerInjectionPoint(2);
class C1 {

    toString(a3, a4) {
FuzzerInjectionPoint(4);
        return v0;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v5 = new C1();
FuzzerInjectionPoint(8);
const v10 = new SharedArrayBuffer(3406, { maxByteLength: 3406 });
FuzzerInjectionPoint(9);
const v12 = new Float64Array(v10);
FuzzerInjectionPoint(10);
const v13 = [v5];
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
    v12.set(v13);
FuzzerInjectionPoint(13);
} catch(e15) {
FuzzerInjectionPoint(14);
}