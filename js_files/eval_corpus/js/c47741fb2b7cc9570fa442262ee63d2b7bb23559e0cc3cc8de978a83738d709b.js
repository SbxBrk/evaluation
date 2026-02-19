
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-429530305,-65535,4294967297,1073741824];
FuzzerInjectionPoint(2);
for (let i3 = 0, i4 = 10; i4; i4--) {
FuzzerInjectionPoint(3);
    Object.defineProperty(v0, i4, { writable: true, configurable: true, enumerable: true, value: i4 });
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    const v13 = new Int8Array(1354);
FuzzerInjectionPoint(7);
    const v14 = v13[921];
FuzzerInjectionPoint(8);
    class C15 {

    }
FuzzerInjectionPoint(10);
    const v16 = { d: v14 };
FuzzerInjectionPoint(11);
    return v0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f10();
FuzzerInjectionPoint(14);
f10();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(16);
f10();