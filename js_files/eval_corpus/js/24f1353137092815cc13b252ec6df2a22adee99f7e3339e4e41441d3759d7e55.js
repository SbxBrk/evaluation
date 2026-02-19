
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = { e: Date };
FuzzerInjectionPoint(3);
    const v6 = { ...v5 };
FuzzerInjectionPoint(4);
    for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return 4294967296;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v16 = f2();
FuzzerInjectionPoint(9);
new Int16Array(4294967296);
FuzzerInjectionPoint(10);
f2(f2, v16);
FuzzerInjectionPoint(11);