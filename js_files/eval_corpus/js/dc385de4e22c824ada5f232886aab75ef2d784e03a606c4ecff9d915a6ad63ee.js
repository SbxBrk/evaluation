
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v14 = { maxByteLength: 1064247757 };
FuzzerInjectionPoint(2);
const v16 = new SharedArrayBuffer(3936, v14);
FuzzerInjectionPoint(3);
const v18 = new Int32Array(v16);
FuzzerInjectionPoint(4);
function f27(a28, a29, a30) {
FuzzerInjectionPoint(5);
    async function f31(a32, a33, a34) {
FuzzerInjectionPoint(6);
        await a30;
FuzzerInjectionPoint(7);
        return v14;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f31();
FuzzerInjectionPoint(10);
    return 1064247757;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v18.set([9007199254740991,-13,-4096,2,-1801584132,65536,4294967296,-2,1]);
FuzzerInjectionPoint(13);