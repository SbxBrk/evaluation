
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f7(a8, a9) {
FuzzerInjectionPoint(3);
        Symbol.toPrimitive;
FuzzerInjectionPoint(4);
        const v13 = Array(a8);
FuzzerInjectionPoint(5);
        const v14 = { __proto__: v13 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7(f3, -663532.7850352083);
FuzzerInjectionPoint(8);
    WeakSet[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(9);
    function f18(a19, a20) {
FuzzerInjectionPoint(10);
        const v21 = { [WeakSet]: a20 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v24 = new Uint8Array(255);
FuzzerInjectionPoint(13);
    v24.find(f18);
FuzzerInjectionPoint(14);
    return ~-663532.7850352083;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
[409496782n];
FuzzerInjectionPoint(19);
[3n,-1n];
FuzzerInjectionPoint(20);