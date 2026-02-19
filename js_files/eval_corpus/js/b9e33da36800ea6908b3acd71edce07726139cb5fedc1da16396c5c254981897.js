
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array();
FuzzerInjectionPoint(2);
const v6 = v3.copyWithin(-971254786, 256, -971254786);
FuzzerInjectionPoint(3);
class C7 extends Uint8ClampedArray {

    [Uint32Array];

    constructor(a9, a10) {
FuzzerInjectionPoint(6);
        super(a9);
FuzzerInjectionPoint(7);
        const v11 = %WasmArray();
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C7(v6, -971254786);
FuzzerInjectionPoint(11);
new C7("1297408425");