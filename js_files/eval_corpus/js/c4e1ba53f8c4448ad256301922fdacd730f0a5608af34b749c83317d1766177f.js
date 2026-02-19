
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
        const v9 = new Float64Array(512);
FuzzerInjectionPoint(6);
        for (const v12 in v9) {
FuzzerInjectionPoint(7);
            Array(1820);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f14(a15, a16) {
FuzzerInjectionPoint(12);
    const v17 = [];
FuzzerInjectionPoint(13);
    function f18(a19, a20) {
FuzzerInjectionPoint(14);
        Object.defineProperty(a20, 193, { configurable: true, enumerable: true, set: f18 });
FuzzerInjectionPoint(15);
        ({}).constructor.preventExtensions(a20);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f18(v17, v17);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f14();
FuzzerInjectionPoint(20);
f14();
FuzzerInjectionPoint(21);
f5();