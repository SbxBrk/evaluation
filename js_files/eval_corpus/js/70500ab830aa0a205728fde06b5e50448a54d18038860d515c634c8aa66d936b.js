
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-304864.25120353396,3.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v6 = new ArrayBuffer(158, { maxByteLength: 158 });
FuzzerInjectionPoint(4);
    const v8 = new BigInt64Array(v6);
FuzzerInjectionPoint(5);
    return v8.set(ArrayBuffer);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v0[Symbol.search] = f1;
FuzzerInjectionPoint(8);
const v13 = ([3.0,-Infinity,300.92769714820565]).join();
FuzzerInjectionPoint(9);
try { v13.search(v0); } catch (e) {}
FuzzerInjectionPoint(10);