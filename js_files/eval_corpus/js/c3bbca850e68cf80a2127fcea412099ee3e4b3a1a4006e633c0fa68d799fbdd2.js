
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f7();
FuzzerInjectionPoint(5);
    const v10 = Array();
FuzzerInjectionPoint(6);
    const v11 = { __proto__: v10 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
WeakSet[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
function f13(a14, a15) {
FuzzerInjectionPoint(10);
    const v16 = { [WeakSet]: a15 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v19 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v19.find(f13);
FuzzerInjectionPoint(14);