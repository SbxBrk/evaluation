
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    get f() {
FuzzerInjectionPoint(3);
        const v7 = new ArrayBuffer(48, { maxByteLength: 268435439 });
FuzzerInjectionPoint(4);
        const v9 = new Uint32Array(v7);
FuzzerInjectionPoint(5);
        return v9;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v10 = new C1();
FuzzerInjectionPoint(9);
v10.f.lastIndexOf(1307);