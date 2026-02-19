
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-304864.25120353396,3.0];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    ArrayBuffer[0] = "-16";
FuzzerInjectionPoint(4);
    const v8 = new ArrayBuffer(158, { maxByteLength: 158 });
FuzzerInjectionPoint(5);
    const v10 = new BigInt64Array(v8);
FuzzerInjectionPoint(6);
    v10.set(ArrayBuffer);
FuzzerInjectionPoint(7);
    return BigInt64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v2[Symbol.search] = f3;
FuzzerInjectionPoint(10);
([3.0,-Infinity,300.92769714820565]).join().search(v2);
FuzzerInjectionPoint(11);