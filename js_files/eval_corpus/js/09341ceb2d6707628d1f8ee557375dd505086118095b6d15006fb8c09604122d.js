
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(9, { maxByteLength: 1024 });
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(v4);
FuzzerInjectionPoint(3);
v6[0];
FuzzerInjectionPoint(4);
const v8 = /abc?/musg;
FuzzerInjectionPoint(5);
const v9 = /W/dsgi;
FuzzerInjectionPoint(6);
function f10(a11, a12) {
FuzzerInjectionPoint(7);
    return -a11.flags.lastIndexOf();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f10(); } catch (e) {}
FuzzerInjectionPoint(10);
f10(v8);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(12);
f10(v9);
FuzzerInjectionPoint(13);