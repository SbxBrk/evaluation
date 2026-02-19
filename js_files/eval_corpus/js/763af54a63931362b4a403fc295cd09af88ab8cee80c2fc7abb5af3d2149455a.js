
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    Array.e = Array;
FuzzerInjectionPoint(3);
    const v5 = Array(581);
FuzzerInjectionPoint(4);
    const v10 = new SharedArrayBuffer(65537, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(5);
    const v12 = new BigInt64Array(v10);
FuzzerInjectionPoint(6);
    const v15 = new BigUint64Array(1);
FuzzerInjectionPoint(7);
    v12.set(v15);
FuzzerInjectionPoint(8);
    v5.d = v5;
FuzzerInjectionPoint(9);
    function f17(a18) {
FuzzerInjectionPoint(10);
        function f19() {
FuzzerInjectionPoint(11);
            return 581;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f19.d = f19;
FuzzerInjectionPoint(14);
        return a18;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(v5, 580, { enumerable: true, set: f17 });
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f1.prototype;
FuzzerInjectionPoint(20);
const t19 = v20.constructor;
FuzzerInjectionPoint(21);
t19();
FuzzerInjectionPoint(22);
const v26 = new Int8Array([Array]);
FuzzerInjectionPoint(23);
v26.join();
FuzzerInjectionPoint(24);
v20.constructor(f1);
FuzzerInjectionPoint(25);