
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v8 = new ArrayBuffer(316, { maxByteLength: 1024 });
FuzzerInjectionPoint(4);
        const v10 = new Float32Array(v8);
FuzzerInjectionPoint(5);
        super[[4,-1473539590,268435439,7,6,1073741825,-1437035444,-65537]] = v10;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v12 = new C0();
FuzzerInjectionPoint(9);
d8.serializer.serialize(v12);